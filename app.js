(() => {
    'use strict';

    /* =========================================================================
     * CONFIGURACIÓN CENTRALIZADA
     * ========================================================================= */
    const SITE_CONFIG = Object.freeze({
        name: 'Liliana Pistan',
        role: 'Desarrolladora Full Stack · Enfoque Backend',
        githubUrl: 'https://github.com/LilianaPistan',
        linkedinUrl: 'https://www.linkedin.com/in/liliana-pistan89',
        email: 'lilipistan27@gmail.com',
        web3formsAccessKey: 'eafe77fe-1082-4a9a-96d7-abe82e0df863'
    });

    const CATEGORIES = Object.freeze([
        { id: 'all', label: 'Todos' },
        { id: 'python-mysql', label: 'Python / SQL' },
        { id: 'web-api', label: 'Web & API' },
        { id: 'android-java', label: 'Android / Java' }
    ]);

    /* =========================================================================
     * PROYECTOS DESTACADOS (4 PROYECTOS ACTUALIZADOS)
     * ========================================================================= */
    const PROJECTS = Object.freeze([
        {
            id: 'petroleo',
            categories: ['python-mysql', 'web-api'],
            title: 'Petrok Academy — Cursos de Oil & Gas',
            status: 'En Producción',
            role: 'Full Stack & API REST',
            summary: 'Plataforma web y API REST orientada a capacitación técnica en Oil & Gas. Incluye catálogo de cursos con videos y documentos, carrito de compra en sesión, registro de alumnos, autenticación con 2FA y despliegue activo en PythonAnywhere.',
            stack: ['Python', 'Flask', 'SQLite', 'Jinja2', 'Bootstrap 5', 'JavaScript', 'API REST v1', '2FA'],
            diagramNodes: ['Web (Bootstrap/JS)', 'Flask API REST v1', 'SQLite'],
            endpoints: [
                { method: 'GET', path: '/api/v1/health' },
                { method: 'GET', path: '/api/v1/courses' },
                { method: 'POST', path: '/api/v1/auth/verify-2fa' },
                { method: 'POST', path: '/api/v1/cart' }
            ],
            githubUrl: 'https://github.com/LilianaPistan/Petrok-Academy',
            externalDemoUrl: 'https://lilianapistan31.pythonanywhere.com/',
            architecture: {
                backend: [
                    'Arquitectura modular en Flask separando rutas web, endpoints API REST v1, modelos y configuración con variables de entorno.',
                    'Flujo completo de registro, inicio de sesión, verificación en dos pasos (2FA) y gestión de carrito en sesión.',
                    'Endpoints JSON con códigos HTTP semánticos para estado del servicio, cursos, alumnos y carrito.'
                ],
                database: [
                    'Persistencia relacional en SQLite con manejo estructurado de usuarios, cursos, alumnos y opiniones.',
                    'Consultas SQL parametrizadas para prevenir inyección SQL y resguardar la integridad de los datos.'
                ],
                security: [
                    'Contraseñas almacenadas con hash seguro (werkzeug.security) y validación 2FA antes de acceder a rutas protegidas.',
                    'Cookies de sesión configuradas con HttpOnly, SameSite y soporte Secure sobre HTTPS en producción.'
                ]
            }
        },
        {
            id: 'portafolio-devs',
            categories: ['python-mysql', 'web-api'],
            title: 'Plataforma de Portfolios para Desarrolladores',
            status: 'Proyecto en Equipo',
            role: 'Backend, SQL & Bruno',
            summary: 'Aplicación web colaborativa para centralizar perfiles y proyectos de desarrolladores. Mi aporte estuvo enfocado en el backend: diseño de modelos, implementación de rutas REST, integración con base de datos SQL y validación de endpoints con colecciones en Bruno.',
            stack: ['Python', 'SQL', 'API REST', 'Bruno', 'HTML5', 'CSS3', 'JavaScript'],
            diagramNodes: ['Cliente Web', 'Backend REST + Bruno', 'Base de Datos SQL'],
            endpoints: [
                { method: 'GET', path: '/api/devs' },
                { method: 'POST', path: '/api/proyectos' },
                { method: 'PUT', path: '/api/perfil/{id}' }
            ],
            githubUrl: 'https://github.com/LilianaPistan/proj-informatico-portfolio',
            externalDemoUrl: '',
            architecture: {
                backend: [
                    'Desarrollo de modelos de negocio y rutas REST CRUD dentro de un flujo de trabajo grupal.',
                    'Creación y ejecución de colecciones de prueba en Bruno para validar respuestas HTTP, códigos de estado y payloads JSON.',
                    'Separación de responsabilidades entre rutas, lógica de servidor y capa de acceso a datos.'
                ],
                database: [
                    'Integración relacional en SQL para persistir desarrolladores, proyectos y tecnologías asociadas.',
                    'Consultas estructuradas y parametrizadas para filtros dinámicos y actualización segura de registros.'
                ],
                security: [
                    'Validación de payloads JSON en alta y edición de proyectos desde el servidor.',
                    'Control de errores y escape seguro en renderizado para prevenir XSS.'
                ]
            }
        },
        {
            id: 'cuenta-corriente',
            categories: ['android-java', 'web-api'],
            title: 'App de Cuenta Corriente (Web PHP & Android)',
            status: 'Proyecto en Equipo',
            role: 'PHP · Android · Geocodificación',
            summary: 'Sistema web y móvil colaborativo para gestión comercial y entregas a prueba desplegado en Railway. Desarrollé los módulos de gestión de clientas, catálogo de prendas y geocodificación en PHP/JS, y su contraparte en la app Android (Java) conectada a la API REST.',
            stack: ['PHP (API REST)', 'Java', 'Android Studio', 'JavaScript', 'Geocodificación', 'MySQL', 'Railway'],
            diagramNodes: ['Web & Android (Java)', 'API REST en PHP', 'MySQL (Railway)'],
            endpoints: [
                { method: 'GET', path: '/api/estado.php' },
                { method: 'POST', path: '/api/clientes.php' },
                { method: 'GET', path: '/api/catalogo.php' }
            ],
            githubUrl: 'https://github.com/LilianaPistan/app_cuenta_corriente_android',
            externalDemoUrl: '',
            architecture: {
                backend: [
                    'Desarrollo en PHP del CRUD de clientas y catálogo de prendas expuesto mediante la API REST compartida entre la web y Android.',
                    'Implementación de geocodificación de direcciones en el módulo de clientas dentro de la versión web (TP N.º 1).',
                    'Consumo de la API REST desde Android en Java para alta, listado y administración de clientas y catálogo de prendas.'
                ],
                database: [
                    'Persistencia relacional en MySQL desplegada en Railway compartida por el frontend web y la aplicación móvil.',
                    'Consultas preparadas desde PHP para mantener la integridad de los registros de clientas y prendas.'
                ],
                security: [
                    'Validación de datos en los módulos de clientas y catálogo tanto en el cliente Android como en los endpoints PHP.',
                    'Consumo autenticado de la API compartida con manejo controlado de errores de red y respuestas HTTP.'
                ]
            }
        },
        {
            id: 'recibos-sueldo',
            categories: ['web-api'],
            title: 'Sistema de Recibos de Sueldos y Firma Digital',
            status: 'Deploy Activo',
            role: 'Frontend Modular & Roles',
            summary: 'Aplicación web para emisión, seguimiento y firma digital de recibos de sueldo con vistas diferenciadas para RRHH y Empleados. Incluye carga de comprobantes en Base64, firma táctil en canvas y renderizado seguro del DOM.',
            stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'SignaturePad', 'localStorage', 'Anti-XSS'],
            diagramNodes: ['RRHH / Empleado', 'Lógica Modular JS', 'Canvas + Storage'],
            endpoints: [
                { method: 'POST', path: '/api/recibos' },
                { method: 'PATCH', path: '/api/recibos/{id}/firmar' },
                { method: 'GET', path: '/api/nomina/empleados' }
            ],
            githubUrl: 'https://github.com/LilianaPistan/sistema-recibos-sueldo',
            externalDemoUrl: 'https://lilianapistan.github.io/sistema-recibos-sueldo/',
            architecture: {
                backend: [
                    'Flujo desacoplado por roles (RRHH y Empleado) preparado para conectarse a un backend REST con autenticación JWT.',
                    'Panel de RRHH con métricas en tiempo real, emisión de liquidaciones por período y seguimiento de nómina.'
                ],
                database: [
                    'Persistencia estructurada en localStorage con cuentas demo precargadas y validación de comprobantes en Base64.',
                    'Registro de fecha/hora de conformidad y captura de firma digital exportada desde HTML5 Canvas.'
                ],
                security: [
                    'Renderizado seguro del DOM mediante nodos (cero innerHTML sobre datos de usuario) para prevenir XSS.',
                    'Control de tamaño y formato de archivos adjuntos, y separación estricta de acciones según rol.'
                ]
            }
        }
    ]);

    /* =========================================================
     * UTILIDADES DOM SEGURAS (CERO innerHTML)
     * ========================================================= */
    function el(tag, className, textContent) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (textContent !== undefined && textContent !== null) {
            node.textContent = String(textContent);
        }
        return node;
    }

    function clearNode(node) {
        while (node && node.firstChild) node.removeChild(node.firstChild);
    }

    function buildArchitectureSvg(nodes) {
        const SVG_NS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 600 88');
        svg.setAttribute('class', 'arch-svg');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', 'Diagrama de arquitectura: ' + nodes.join(' hacia '));

        const positions = [
            { x: 12, w: 162 },
            { x: 219, w: 162 },
            { x: 426, w: 162 }
        ];

        nodes.forEach((label, idx) => {
            const pos = positions[idx];
            const g = document.createElementNS(SVG_NS, 'g');

            const rect = document.createElementNS(SVG_NS, 'rect');
            rect.setAttribute('x', String(pos.x));
            rect.setAttribute('y', '16');
            rect.setAttribute('width', String(pos.w));
            rect.setAttribute('height', '54');
            rect.setAttribute('rx', '12');
            rect.setAttribute('fill', idx === 1 ? 'rgba(var(--accent-rgb), 0.14)' : '#111827');
            rect.setAttribute('stroke', idx === 1 ? 'var(--accent-light)' : '#374151');
            rect.setAttribute('stroke-width', '1.5');
            g.appendChild(rect);

            const text = document.createElementNS(SVG_NS, 'text');
            text.setAttribute('x', String(pos.x + pos.w / 2));
            text.setAttribute('y', '47');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', idx === 1 ? '#f3f4f6' : '#d1d5db');
            text.setAttribute('font-size', '11.5');
            text.setAttribute('font-family', 'JetBrains Mono, monospace');
            text.textContent = label;
            g.appendChild(text);

            svg.appendChild(g);

            if (idx < nodes.length - 1) {
                const startX = pos.x + pos.w + 6;
                const endX = positions[idx + 1].x - 6;

                const line = document.createElementNS(SVG_NS, 'line');
                line.setAttribute('x1', String(startX));
                line.setAttribute('y1', '43');
                line.setAttribute('x2', String(endX - 5));
                line.setAttribute('y2', '43');
                line.setAttribute('stroke', 'var(--accent-light)');
                line.setAttribute('stroke-width', '1.8');
                line.setAttribute('stroke-dasharray', '4 3');
                svg.appendChild(line);

                const arrow = document.createElementNS(SVG_NS, 'polygon');
                arrow.setAttribute('points', `${endX},43 ${endX - 8},38 ${endX - 8},48`);
                arrow.setAttribute('fill', 'var(--accent-light)');
                svg.appendChild(arrow);
            }
        });

        return svg;
    }

    function hydrateSiteConfig() {
        document.querySelectorAll('[data-site-name]').forEach((node) => {
            node.textContent = SITE_CONFIG.name;
        });
        document.querySelectorAll('[data-site-github]').forEach((node) => {
            node.setAttribute('href', SITE_CONFIG.githubUrl);
        });
        document.querySelectorAll('[data-site-linkedin]').forEach((node) => {
            node.setAttribute('href', SITE_CONFIG.linkedinUrl);
        });
        document.querySelectorAll('[data-site-email]').forEach((node) => {
            node.setAttribute('href', 'mailto:' + SITE_CONFIG.email);
            node.textContent = SITE_CONFIG.email;
        });
        const yearEl = document.getElementById('current-year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    }

    /* =========================================================
     * MÓDULO 1: ThemeModule (FUCSIA / VERDE + MENÚ MÓVIL)
     * ========================================================= */
    const ThemeModule = (() => {
        const VALID_THEMES = new Set(['fuchsia', 'green']);
        const STORAGE_KEY = 'liliana_portfolio_theme';
        const themeButtons = document.querySelectorAll('.theme-btn');
        let currentTheme = 'fuchsia';

        function readSaved() {
            try {
                const saved = window.localStorage.getItem(STORAGE_KEY);
                return saved && VALID_THEMES.has(saved) ? saved : 'fuchsia';
            } catch (_err) {
                return currentTheme;
            }
        }

        function save(theme) {
            try {
                window.localStorage.setItem(STORAGE_KEY, theme);
            } catch (_err) {
                // Fallback silencioso
            }
        }

        function apply(theme) {
            if (!VALID_THEMES.has(theme)) return;
            currentTheme = theme;
            document.documentElement.setAttribute('data-theme', theme);
            save(theme);

            themeButtons.forEach((btn) => {
                const active = btn.getAttribute('data-set-theme') === theme;
                btn.setAttribute('aria-pressed', String(active));
                btn.classList.toggle('is-active', active);
            });
        }

        function initMobileMenu() {
            const toggle = document.getElementById('menu-toggle');
            const menu = document.getElementById('mobile-menu');
            const iconOpen = document.getElementById('icon-open');
            const iconClose = document.getElementById('icon-close');

            function setOpen(open) {
                if (!toggle || !menu) return;
                toggle.setAttribute('aria-expanded', String(open));
                menu.classList.toggle('is-hidden', !open);
                if (iconOpen && iconClose) {
                    iconOpen.classList.toggle('is-hidden', open);
                    iconClose.classList.toggle('is-hidden', !open);
                }
            }

            if (toggle) {
                toggle.addEventListener('click', () => {
                    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
                });
            }
            document.querySelectorAll('.mobile-link').forEach((link) => {
                link.addEventListener('click', () => setOpen(false));
            });
        }

        function init() {
            apply(readSaved());
            themeButtons.forEach((btn) => {
                btn.addEventListener('click', () => apply(btn.getAttribute('data-set-theme')));
            });
            initMobileMenu();
        }

        return { init };
    })();

    /* =========================================================
     * MÓDULO 2: RevealModule (SCROLL-REVEAL SEGURO)
     * ========================================================= */
    const RevealModule = (() => {
        function init() {
            const targets = document.querySelectorAll('[data-reveal]');
            if (!targets.length) return;

            const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReduced || !('IntersectionObserver' in window)) {
                targets.forEach((node) => node.classList.add('is-visible'));
                return;
            }

            document.documentElement.classList.add('reveal-ready');

            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

            targets.forEach((node) => observer.observe(node));

            setTimeout(() => {
                targets.forEach((node) => node.classList.add('is-visible'));
            }, 1800);
        }

        return { init };
    })();

    /* =========================================================
     * MÓDULO 3: DemoModalModule (DEMO INTERACTIVA + ARQUITECTURA)
     * ========================================================= */
    const DemoModalModule = (() => {
        const modal = document.getElementById('project-modal');
        const closeBtn = document.getElementById('modal-close-btn');
        const tabDemo = document.getElementById('tab-demo');
        const tabArch = document.getElementById('tab-arch');
        const panelDemo = document.getElementById('panel-demo');
        const panelArch = document.getElementById('panel-arch');
        const uiPanel = document.getElementById('demo-ui-panel');
        const statusEl = document.getElementById('demo-http-status');
        const jsonOutput = document.getElementById('demo-json-output');
        const externalDemoLink = document.getElementById('modal-external-demo');

        let lastTrigger = null;

        const state = {
            cursos: [
                { id: 101, titulo: 'Perforación y Control de Pozos', nivel: 'Inicial', cupos: 6, precio: '$120.000' },
                { id: 102, titulo: 'Seguridad Operativa en Yacimientos', nivel: 'Intermedio', cupos: 4, precio: '$145.000' },
                { id: 103, titulo: 'Producción y Optimización de Pozos', nivel: 'Avanzado', cupos: 3, precio: '$180.000' }
            ],
            devs: [
                { id: 1, nombre: 'Liliana Pistan', rol: 'Full Stack · Backend', techs: ['Python', 'PHP', 'MySQL'] },
                { id: 2, nombre: 'Martín Gómez', rol: 'Backend Developer', techs: ['Python', 'MySQL'] },
                { id: 3, nombre: 'Carla Ruiz', rol: 'Android & API Dev', techs: ['Java', 'API REST'] }
            ],
            clientes: [
                { id: 501, nombre: 'Sofía Álvarez', direccion: 'Av. San Martín 450', lat: -46.5419, lng: -68.9359 },
                { id: 502, nombre: 'Laura Méndez', direccion: 'Belgrano 210', lat: -46.5432, lng: -68.9314 },
                { id: 503, nombre: 'Romina Paz', direccion: 'Rivadavia 890', lat: -46.5395, lng: -68.9401 }
            ],
            catalogo: [
                { id: 201, prenda: 'Campera de Jean', talle: 'M', precio: 48000, stock: 4 },
                { id: 202, prenda: 'Remera Algodón Básica', talle: 'S', precio: 18500, stock: 9 },
                { id: 203, prenda: 'Pantalón Cargo', talle: '40', precio: 39000, stock: 3 }
            ],
            recibos: [
                { id: 901, empleado: 'Carlos Gómez', periodo: 'Noviembre 2026', concepto: 'Sueldo Mensual', monto: 1180000, firmado: false },
                { id: 902, empleado: 'Carlos Gómez', periodo: 'Octubre 2026', concepto: 'Sueldo Mensual', monto: 1125000, firmado: true }
            ]
        };

        function writeConsole(httpStatus, payload) {
            if (statusEl) statusEl.textContent = httpStatus;
            if (jsonOutput) jsonOutput.textContent = JSON.stringify(payload, null, 2);
        }

        function setActiveTab(mode) {
            const isDemo = mode === 'demo';
            tabDemo.setAttribute('aria-selected', String(isDemo));
            tabArch.setAttribute('aria-selected', String(!isDemo));
            tabDemo.classList.toggle('is-active', isDemo);
            tabArch.classList.toggle('is-active', !isDemo);
            panelDemo.classList.toggle('is-hidden', !isDemo);
            panelArch.classList.toggle('is-hidden', isDemo);
        }

        function renderArchitecture(project) {
            clearNode(panelArch);
            const sections = [
                { title: 'Lógica Backend & POO', items: project.architecture.backend },
                { title: 'Base de Datos & Persistencia', items: project.architecture.database },
                { title: 'Seguridad Aplicada', items: project.architecture.security }
            ];

            sections.forEach((sec) => {
                const block = el('div', 'arch-block');
                block.appendChild(el('h4', 'arch-block-title', sec.title));
                const ul = el('ul', 'arch-list');
                sec.items.forEach((item) => ul.appendChild(el('li', '', item)));
                block.appendChild(ul);
                panelArch.appendChild(block);
            });
        }

        function renderDemoPetroleo() {
            let selectedCourseId = state.cursos[0].id;

            function draw() {
                clearNode(uiPanel);
                uiPanel.appendChild(el('p', 'demo-lead', 'Elegí un curso técnico, ingresá un alumno de prueba y simulá POST /api/v1/students con control de cupo en vivo.'));

                const list = el('div', 'demo-list');
                state.cursos.forEach((curso) => {
                    const selected = curso.id === selectedCourseId;
                    const btn = el('button', selected ? 'demo-item-btn is-selected' : 'demo-item-btn');
                    btn.type = 'button';

                    const left = el('div');
                    left.appendChild(el('div', 'demo-item-title', curso.titulo));
                    left.appendChild(el('div', 'demo-item-sub', `Nivel: ${curso.nivel} · ${curso.precio}`));

                    const right = el('span', curso.cupos > 0 ? 'demo-cupo-badge' : 'demo-cupo-badge is-empty', curso.cupos > 0 ? `${curso.cupos} cupos` : 'Sin cupo');

                    btn.appendChild(left);
                    btn.appendChild(right);
                    btn.addEventListener('click', () => {
                        selectedCourseId = curso.id;
                        writeConsole('200 OK · GET /api/v1/courses/' + curso.id, { data: curso });
                        draw();
                    });
                    list.appendChild(btn);
                });
                uiPanel.appendChild(list);

                const form = el('form', 'demo-form');
                const input = el('input', 'demo-input');
                input.type = 'text';
                input.placeholder = 'Nombre del alumno de prueba (ej. Ana López)';
                input.maxLength = 60;
                input.required = true;

                const submit = el('button', 'demo-submit-btn', 'Simular Inscripción');
                submit.type = 'submit';

                form.appendChild(input);
                form.appendChild(submit);
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const alumno = input.value.trim().replace(/[<>]/g, '');
                    if (alumno.length < 2) return;

                    const curso = state.cursos.find((c) => c.id === selectedCourseId);
                    if (!curso || curso.cupos <= 0) {
                        writeConsole('409 Conflict · POST /api/v1/students', {
                            status: 409,
                            error: 'No quedan cupos disponibles para este curso.'
                        });
                        return;
                    }

                    curso.cupos -= 1;
                    writeConsole('201 Created · POST /api/v1/students', {
                        status: 201,
                        message: 'Alumno registrado en SQLite',
                        data: {
                            inscripcion_id: Math.floor(1000 + Math.random() * 9000),
                            alumno,
                            curso_id: curso.id,
                            curso: curso.titulo,
                            cupos_restantes: curso.cupos,
                            timestamp: new Date().toISOString()
                        }
                    });
                    draw();
                });
                uiPanel.appendChild(form);
            }

            writeConsole('200 OK · GET /api/v1/courses', {
                endpoint: '/api/v1/courses',
                total: state.cursos.length,
                data: state.cursos
            });
            draw();
        }

        function renderDemoPortafolioDevs() {
            let activeTech = 'Todas';

            function draw() {
                clearNode(uiPanel);
                uiPanel.appendChild(el('p', 'demo-lead', 'Filtrá perfiles por tecnología (GET /api/devs) o publicá un proyecto de prueba (POST /api/proyectos).'));

                const filterRow = el('div', 'demo-filter-row');
                ['Todas', 'Python', 'PHP', 'Java'].forEach((tech) => {
                    const active = tech === activeTech;
                    const btn = el('button', active ? 'demo-chip-btn is-active' : 'demo-chip-btn', tech);
                    btn.type = 'button';
                    btn.addEventListener('click', () => {
                        activeTech = tech;
                        const result = tech === 'Todas' ? state.devs : state.devs.filter((d) => d.techs.includes(tech));
                        writeConsole('200 OK · GET /api/devs', {
                            endpoint: tech === 'Todas' ? '/api/devs' : `/api/devs?tech=${tech}`,
                            count: result.length,
                            results: result
                        });
                        draw();
                    });
                    filterRow.appendChild(btn);
                });
                uiPanel.appendChild(filterRow);

                const grid = el('div', 'demo-dev-grid');
                const items = activeTech === 'Todas' ? state.devs : state.devs.filter((d) => d.techs.includes(activeTech));
                items.forEach((dev) => {
                    const card = el('div', 'demo-dev-card');
                    card.appendChild(el('h4', 'demo-item-title', dev.nombre));
                    card.appendChild(el('p', 'demo-dev-role', dev.rol));
                    const tags = el('div', 'demo-dev-tags');
                    dev.techs.forEach((t) => tags.appendChild(el('span', 'demo-mini-tag', t)));
                    card.appendChild(tags);
                    grid.appendChild(card);
                });
                uiPanel.appendChild(grid);

                const form = el('form', 'demo-form');
                const input = el('input', 'demo-input');
                input.type = 'text';
                input.placeholder = 'Título de proyecto de prueba (ej. API de Facturación)';
                input.maxLength = 60;
                input.required = true;

                const submit = el('button', 'demo-submit-btn', 'Publicar Proyecto');
                submit.type = 'submit';

                form.appendChild(input);
                form.appendChild(submit);
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const titulo = input.value.trim().replace(/[<>]/g, '');
                    if (titulo.length < 3) return;
                    writeConsole('201 Created · POST /api/proyectos', {
                        status: 201,
                        message: 'Proyecto publicado en el portafolio',
                        data: {
                            id: Math.floor(100 + Math.random() * 900),
                            titulo,
                            stack: activeTech === 'Todas' ? ['Python', 'SQL'] : [activeTech, 'SQL'],
                            created_at: new Date().toISOString()
                        }
                    });
                    input.value = '';
                });
                uiPanel.appendChild(form);
            }

            writeConsole('200 OK · GET /api/devs', {
                endpoint: '/api/devs',
                count: state.devs.length,
                results: state.devs
            });
            draw();
        }

        function renderDemoAndroid() {
            let activeView = 'clientes';
            let selectedId = state.clientes[0].id;

            function draw() {
                clearNode(uiPanel);
                uiPanel.appendChild(el('p', 'demo-lead', 'Alterná entre Clientas (con geocodificación) y Catálogo de Prendas para simular GET y POST contra la API REST en PHP.'));

                const phone = el('div', 'demo-phone');
                const topBar = el('div', 'demo-phone-bar');
                topBar.appendChild(el('span', 'text-accent', 'CuentaCorrienteApp'));
                topBar.appendChild(el('span', 'demo-sim-note', 'Java · PHP API'));
                phone.appendChild(topBar);

                const tabs = el('div', 'demo-filter-row');
                [
                    { id: 'clientes', label: 'Clientas' },
                    { id: 'catalogo', label: 'Catálogo' }
                ].forEach((tab) => {
                    const isActive = tab.id === activeView;
                    const btn = el('button', isActive ? 'demo-chip-btn is-active' : 'demo-chip-btn', tab.label);
                    btn.type = 'button';
                    btn.addEventListener('click', () => {
                        activeView = tab.id;
                        if (activeView === 'clientes') {
                            selectedId = state.clientes[0].id;
                            writeConsole('200 OK · GET /api/clientes.php', {
                                endpoint: '/api/clientes.php',
                                total: state.clientes.length,
                                data: state.clientes
                            });
                        } else {
                            selectedId = state.catalogo[0].id;
                            writeConsole('200 OK · GET /api/catalogo.php', {
                                endpoint: '/api/catalogo.php',
                                total: state.catalogo.length,
                                data: state.catalogo
                            });
                        }
                        draw();
                    });
                    tabs.appendChild(btn);
                });
                phone.appendChild(tabs);

                const list = el('div', 'demo-list');

                if (activeView === 'clientes') {
                    state.clientes.forEach((cli) => {
                        const isSel = cli.id === selectedId;
                        const row = el('button', isSel ? 'demo-phone-row is-selected' : 'demo-phone-row');
                        row.type = 'button';
                        row.appendChild(el('span', '', cli.nombre));
                        row.appendChild(el('span', 'demo-sim-note', cli.direccion));
                        row.addEventListener('click', () => {
                            selectedId = cli.id;
                            writeConsole('200 OK · GET /api/clientes.php?id=' + cli.id, {
                                cliente: cli,
                                geocodificacion: { lat: cli.lat, lng: cli.lng }
                            });
                            draw();
                        });
                        list.appendChild(row);
                    });
                    phone.appendChild(list);

                    const form = el('form', 'demo-phone-form');
                    const inputsRow = el('div', 'demo-phone-inputs');

                    const nameInput = el('input', 'demo-input');
                    nameInput.type = 'text';
                    nameInput.placeholder = 'Nombre de clienta';
                    nameInput.maxLength = 50;
                    nameInput.required = true;

                    const dirInput = el('input', 'demo-input');
                    dirInput.type = 'text';
                    dirInput.placeholder = 'Dirección (ej. Mitre 320)';
                    dirInput.maxLength = 60;
                    dirInput.required = true;

                    inputsRow.appendChild(nameInput);
                    inputsRow.appendChild(dirInput);
                    form.appendChild(inputsRow);

                    const submit = el('button', 'demo-submit-btn', 'Alta Clienta + Geocodificar');
                    submit.type = 'submit';
                    form.appendChild(submit);

                    form.addEventListener('submit', (e) => {
                        e.preventDefault();
                        const nombre = nameInput.value.trim().replace(/[<>]/g, '');
                        const direccion = dirInput.value.trim().replace(/[<>]/g, '');
                        if (nombre.length < 2 || direccion.length < 3) return;

                        const nueva = {
                            id: Math.floor(504 + Math.random() * 400),
                            nombre,
                            direccion,
                            lat: Number((-46.54 + (Math.random() - 0.5) * 0.02).toFixed(4)),
                            lng: Number((-68.93 + (Math.random() - 0.5) * 0.02).toFixed(4))
                        };
                        state.clientes.unshift(nueva);
                        selectedId = nueva.id;

                        writeConsole('201 Created · POST /api/clientes.php', {
                            status: 201,
                            message: 'Clienta registrada y dirección geocodificada',
                            data: nueva
                        });
                        draw();
                    });

                    phone.appendChild(form);
                } else {
                    state.catalogo.forEach((item) => {
                        const isSel = item.id === selectedId;
                        const row = el('button', isSel ? 'demo-phone-row is-selected' : 'demo-phone-row');
                        row.type = 'button';
                        row.appendChild(el('span', '', `${item.prenda} (${item.talle})`));
                        row.appendChild(el('span', 'demo-phone-amount', `$${item.precio.toLocaleString('es-AR')}`));
                        row.addEventListener('click', () => {
                            selectedId = item.id;
                            writeConsole('200 OK · GET /api/catalogo.php?id=' + item.id, {
                                prenda: item
                            });
                            draw();
                        });
                        list.appendChild(row);
                    });
                    phone.appendChild(list);

                    const form = el('form', 'demo-phone-form');
                    const inputsRow = el('div', 'demo-phone-inputs');

                    const prendaInput = el('input', 'demo-input');
                    prendaInput.type = 'text';
                    prendaInput.placeholder = 'Prenda (ej. Buzo Oversize)';
                    prendaInput.maxLength = 50;
                    prendaInput.required = true;

                    const precioInput = el('input', 'demo-number-input');
                    precioInput.type = 'number';
                    precioInput.min = '1000';
                    precioInput.step = '500';
                    precioInput.value = '35000';
                    precioInput.setAttribute('aria-label', 'Precio en pesos');

                    inputsRow.appendChild(prendaInput);
                    inputsRow.appendChild(precioInput);
                    form.appendChild(inputsRow);

                    const submit = el('button', 'demo-submit-btn', 'Agregar al Catálogo');
                    submit.type = 'submit';
                    form.appendChild(submit);

                    form.addEventListener('submit', (e) => {
                        e.preventDefault();
                        const prenda = prendaInput.value.trim().replace(/[<>]/g, '');
                        const precio = Number(precioInput.value);
                        if (prenda.length < 2 || !Number.isFinite(precio) || precio <= 0) return;

                        const nueva = {
                            id: Math.floor(204 + Math.random() * 200),
                            prenda,
                            talle: 'M',
                            precio,
                            stock: 5
                        };
                        state.catalogo.unshift(nueva);
                        selectedId = nueva.id;

                        writeConsole('201 Created · POST /api/catalogo.php', {
                            status: 201,
                            message: 'Prenda cargada en el catálogo',
                            data: nueva
                        });
                        draw();
                    });

                    phone.appendChild(form);
                }

                uiPanel.appendChild(phone);
            }

            writeConsole('200 OK · GET /api/clientes.php', {
                endpoint: '/api/clientes.php',
                total: state.clientes.length,
                data: state.clientes
            });
            draw();
        }

        function renderDemoRecibos() {
            function draw() {
                clearNode(uiPanel);
                uiPanel.appendChild(el('p', 'demo-lead', 'Simulá el flujo RRHH / Empleado: firmá un recibo pendiente (PATCH) o emití una nueva liquidación (POST).'));

                const list = el('div', 'demo-list');
                state.recibos.forEach((rec) => {
                    const row = el('div', 'demo-item-row');

                    const left = el('div');
                    left.appendChild(el('div', 'demo-item-title', `${rec.concepto} · ${rec.periodo}`));
                    left.appendChild(el('div', 'demo-item-sub', `${rec.empleado} · $${rec.monto.toLocaleString('es-AR')}`));
                    row.appendChild(left);

                    if (rec.firmado) {
                        row.appendChild(el('span', 'demo-signed-badge', 'Firmado ✓'));
                    } else {
                        const signBtn = el('button', 'demo-sign-btn', 'Simular Firma');
                        signBtn.type = 'button';
                        signBtn.addEventListener('click', () => {
                            rec.firmado = true;
                            writeConsole(`200 OK · PATCH /api/recibos/${rec.id}/firmar`, {
                                status: 200,
                                message: 'Conformidad digital registrada',
                                data: {
                                    recibo_id: rec.id,
                                    empleado: rec.empleado,
                                    periodo: rec.periodo,
                                    firmado: true,
                                    firma_canvas: 'data:image/png;base64,...',
                                    timestamp: new Date().toISOString()
                                }
                            });
                            draw();
                        });
                        row.appendChild(signBtn);
                    }

                    list.appendChild(row);
                });
                uiPanel.appendChild(list);

                const form = el('form', 'demo-form');
                const input = el('input', 'demo-input');
                input.type = 'text';
                input.placeholder = 'Período a emitir (ej. Diciembre 2026)';
                input.maxLength = 40;
                input.required = true;

                const submit = el('button', 'demo-submit-btn', 'Emitir Recibo (RRHH)');
                submit.type = 'submit';

                form.appendChild(input);
                form.appendChild(submit);
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const periodo = input.value.trim().replace(/[<>]/g, '');
                    if (periodo.length < 3) return;

                    const nuevo = {
                        id: Math.floor(903 + Math.random() * 90),
                        empleado: 'Carlos Gómez',
                        periodo,
                        concepto: 'Sueldo Mensual',
                        monto: 1220000,
                        firmado: false
                    };
                    state.recibos.unshift(nuevo);

                    writeConsole('201 Created · POST /api/recibos', {
                        status: 201,
                        message: 'Recibo emitido y notificado al empleado',
                        data: nuevo
                    });
                    draw();
                });
                uiPanel.appendChild(form);
            }

            writeConsole('200 OK · GET /api/recibos', {
                endpoint: '/api/recibos',
                total: state.recibos.length,
                data: state.recibos
            });
            draw();
        }

        function open(project, initialTab) {
            lastTrigger = document.activeElement;
            document.getElementById('modal-badge').textContent = `${project.status} · ${project.role}`;
            document.getElementById('modal-title').textContent = project.title;

            if (externalDemoLink) {
                if (project.externalDemoUrl) {
                    externalDemoLink.setAttribute('href', project.externalDemoUrl);
                    externalDemoLink.classList.remove('is-hidden');
                } else {
                    externalDemoLink.classList.add('is-hidden');
                }
            }

            renderArchitecture(project);
            if (project.id === 'petroleo') renderDemoPetroleo();
            else if (project.id === 'portafolio-devs') renderDemoPortafolioDevs();
            else if (project.id === 'cuenta-corriente') renderDemoAndroid();
            else if (project.id === 'recibos-sueldo') renderDemoRecibos();

            setActiveTab(initialTab === 'arch' ? 'arch' : 'demo');

            modal.classList.remove('is-hidden');
            document.body.style.overflow = 'hidden';
            if (closeBtn) closeBtn.focus();
        }

        function close() {
            modal.classList.add('is-hidden');
            document.body.style.overflow = '';
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        }

        function init() {
            if (closeBtn) closeBtn.addEventListener('click', close);
            if (tabDemo) tabDemo.addEventListener('click', () => setActiveTab('demo'));
            if (tabArch) tabArch.addEventListener('click', () => setActiveTab('arch'));
            if (modal) {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) close();
                });
            }
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal && !modal.classList.contains('is-hidden')) {
                    close();
                }
            });
        }

        return { init, open };
    })();

    /* =========================================================
     * MÓDULO 4: CarouselModule (FILTROS + TECLADO + SWIPE)
     * ========================================================= */
    const CarouselModule = (() => {
        const filtersEl = document.getElementById('project-filters');
        const trackEl = document.getElementById('carousel-track');
        const dotsEl = document.getElementById('carousel-dots');
        const counterEl = document.getElementById('carousel-counter');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');
        const regionEl = document.getElementById('carousel-region');

        let activeCategory = 'all';
        let filtered = [...PROJECTS];
        let index = 0;

        function buildCard(project) {
            const slide = el('div', 'carousel-slide');
            const card = el('article', 'project-card');

            // Cabecera con Diagrama SVG
            const header = el('div', 'project-card-header');
            const pills = el('div', 'project-pills');
            pills.appendChild(el('span', 'pill pill-accent', project.status));
            pills.appendChild(el('span', 'pill pill-muted', project.role));
            header.appendChild(pills);
            header.appendChild(buildArchitectureSvg(project.diagramNodes));
            card.appendChild(header);

            // Cuerpo
            const body = el('div', 'project-card-body');

            const left = el('div', 'project-col-left');
            left.appendChild(el('h3', 'project-title', project.title));
            left.appendChild(el('p', 'project-summary', project.summary));

            const stackWrap = el('div', 'project-stack');
            project.stack.forEach((tech) => {
                stackWrap.appendChild(el('span', 'project-stack-tag', tech));
            });
            left.appendChild(stackWrap);

            const right = el('div', 'project-col-right');
            const epBox = el('div', 'endpoints-box');
            epBox.appendChild(el('p', 'endpoints-label', 'Endpoints principales'));
            project.endpoints.forEach((ep) => {
                const row = el('div', 'endpoint-row');
                row.appendChild(el('span', 'method-badge', ep.method));
                row.appendChild(el('span', 'endpoint-path', ep.path));
                epBox.appendChild(row);
            });
            right.appendChild(epBox);

            // Botones de acción
            const actions = el('div', 'project-actions');

            const demoBtn = el('button', 'btn-demo', 'Probar Demo');
            demoBtn.type = 'button';
            demoBtn.addEventListener('click', () => DemoModalModule.open(project, 'demo'));

            const archBtn = el('button', 'btn-outline', 'Arquitectura');
            archBtn.type = 'button';
            archBtn.addEventListener('click', () => DemoModalModule.open(project, 'arch'));

            const ghLink = el('a', 'btn-outline btn-outline-muted', 'GitHub');
            ghLink.setAttribute('href', project.githubUrl);
            ghLink.setAttribute('target', '_blank');
            ghLink.setAttribute('rel', 'noopener noreferrer');

            actions.appendChild(demoBtn);
            actions.appendChild(archBtn);
            actions.appendChild(ghLink);

            if (project.externalDemoUrl) {
                const extLink = el('a', 'btn-live', 'Demo Live ↗');
                extLink.setAttribute('href', project.externalDemoUrl);
                extLink.setAttribute('target', '_blank');
                extLink.setAttribute('rel', 'noopener noreferrer');
                actions.appendChild(extLink);
            }

            right.appendChild(actions);
            body.appendChild(left);
            body.appendChild(right);
            card.appendChild(body);
            slide.appendChild(card);

            return slide;
        }

        function updateView() {
            const total = filtered.length;
            if (!total) return;

            if (index >= total) index = 0;
            if (index < 0) index = total - 1;

            trackEl.style.transform = `translateX(-${index * 100}%)`;
            if (counterEl) {
                counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
            if (prevBtn) prevBtn.disabled = total <= 1;
            if (nextBtn) nextBtn.disabled = total <= 1;

            clearNode(dotsEl);
            filtered.forEach((proj, idx) => {
                const active = idx === index;
                const dot = el('button', active ? 'carousel-dot is-active' : 'carousel-dot');
                dot.type = 'button';
                dot.setAttribute('aria-label', `Ver proyecto ${idx + 1}: ${proj.title}`);
                dot.setAttribute('aria-selected', String(active));
                dot.addEventListener('click', () => {
                    index = idx;
                    updateView();
                });
                dotsEl.appendChild(dot);
            });
        }

        function renderSlides() {
            clearNode(trackEl);
            filtered.forEach((proj) => trackEl.appendChild(buildCard(proj)));
            index = 0;
            updateView();
        }

        function renderFilters() {
            clearNode(filtersEl);
            CATEGORIES.forEach((cat) => {
                const active = cat.id === activeCategory;
                const btn = el('button', active ? 'filter-btn is-active' : 'filter-btn', cat.label);
                btn.type = 'button';
                btn.setAttribute('role', 'tab');
                btn.setAttribute('aria-selected', String(active));
                btn.addEventListener('click', () => {
                    activeCategory = cat.id;
                    filtered = cat.id === 'all' ? [...PROJECTS] : PROJECTS.filter((p) => p.categories.includes(cat.id));
                    renderFilters();
                    renderSlides();
                });
                filtersEl.appendChild(btn);
            });
        }

        function init() {
            if (prevBtn) prevBtn.addEventListener('click', () => { index -= 1; updateView(); });
            if (nextBtn) nextBtn.addEventListener('click', () => { index += 1; updateView(); });

            if (regionEl) {
                regionEl.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowLeft') { index -= 1; updateView(); }
                    else if (e.key === 'ArrowRight') { index += 1; updateView(); }
                });

                let touchStartX = 0;
                regionEl.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                }, { passive: true });

                regionEl.addEventListener('touchend', (e) => {
                    const delta = e.changedTouches[0].screenX - touchStartX;
                    if (Math.abs(delta) > 45) {
                        index += delta < 0 ? 1 : -1;
                        updateView();
                    }
                }, { passive: true });
            }

            renderFilters();
            renderSlides();
        }

        return { init };
    })();

    /* =========================================================
     * MÓDULO 5: FormSecurityModule (WEB3FORMS + HONEYPOT + REGEX)
     * ========================================================= */
    const FormSecurityModule = (() => {
        const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const NAME_REGEX = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s'-]{2,80}$/;
        const COOLDOWN_MS = 30000;
        let lastSubmitTime = 0;

        function sanitize(value) {
            return String(value).trim().replace(/[<>]/g, '').replace(/\s{2,}/g, ' ');
        }

        function init() {
            const form = document.getElementById('contact-form');
            const statusEl = document.getElementById('form-status');
            const submitBtn = document.getElementById('submit-btn');
            if (!form) return;

            function showStatus(message, type) {
                if (!statusEl) return;
                statusEl.textContent = message;
                statusEl.classList.remove('is-hidden', 'is-success', 'is-warning', 'is-error');
                if (type === 'success') statusEl.classList.add('is-success');
                else if (type === 'warning') statusEl.classList.add('is-warning');
                else statusEl.classList.add('is-error');
            }

            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const hp = document.getElementById('website-hp');
                if (hp && hp.value.trim() !== '') {
                    form.reset();
                    showStatus('Mensaje enviado correctamente.', 'success');
                    return;
                }

                const now = Date.now();
                const remaining = COOLDOWN_MS - (now - lastSubmitTime);
                if (lastSubmitTime > 0 && remaining > 0) {
                    showStatus(`Esperá ${Math.ceil(remaining / 1000)} segundos antes de enviar otro mensaje.`, 'warning');
                    return;
                }

                const nombre = sanitize(document.getElementById('nombre').value);
                const email = sanitize(document.getElementById('email').value);
                const mensaje = sanitize(document.getElementById('mensaje').value);

                if (!NAME_REGEX.test(nombre)) {
                    showStatus('Ingresá un nombre válido (solo letras y espacios, mínimo 2 caracteres).', 'error');
                    return;
                }
                if (!EMAIL_REGEX.test(email)) {
                    showStatus('Ingresá un correo electrónico válido.', 'error');
                    return;
                }
                if (mensaje.length < 10) {
                    showStatus('El mensaje debe tener al menos 10 caracteres.', 'error');
                    return;
                }

                if (!SITE_CONFIG.web3formsAccessKey || SITE_CONFIG.web3formsAccessKey === 'PEGA_ACA_TU_ACCESS_KEY') {
                    showStatus('Falta configurar tu Access Key de Web3Forms en SITE_CONFIG (app.js).', 'error');
                    return;
                }

                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Enviando...';
                }

                try {
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            access_key: SITE_CONFIG.web3formsAccessKey,
                            subject: `Nuevo contacto desde tu Portfolio: ${nombre}`,
                            from_name: 'Portfolio Liliana Pistan',
                            name: nombre,
                            email: email,
                            message: mensaje,
                            botcheck: ''
                        })
                    });

                    const result = await response.json();

                    if (!response.ok || !result.success) {
                        throw new Error(result.message || 'No se pudo enviar el mensaje.');
                    }

                    lastSubmitTime = Date.now();
                    form.reset();
                    showStatus('¡Gracias por escribirme! Tu mensaje fue enviado correctamente.', 'success');
                } catch (_err) {
                    showStatus('No se pudo enviar el mensaje en este momento. Podés escribirme directo a ' + SITE_CONFIG.email + '.', 'error');
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = 'Enviar mensaje';
                    }
                }
            });
        }

        return { init };
    })();

    /* =========================================================
     * INICIALIZACIÓN
     * ========================================================= */
    document.addEventListener('DOMContentLoaded', () => {
        hydrateSiteConfig();
        ThemeModule.init();
        RevealModule.init();
        DemoModalModule.init();
        CarouselModule.init();
        FormSecurityModule.init();
    });
})();
