document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Terminal del hero: única animación del sitio ----------
  const terminalBody = document.getElementById('terminal-body');

  const terminalLines = [
    { text: '{', cls: '' },
    { text: '  "rol": ', cls: 'k', suffix: '"Desarrolladora Backend Junior",', suffixCls: 's' },
    { text: '  "ubicacion": ', cls: 'k', suffix: '"Las Heras, Santa Cruz, AR",', suffixCls: 's' },
    { text: '  "stack": ', cls: 'k', suffix: '["Python", "FastAPI", "Flask", "SQL"],', suffixCls: 's' },
    { text: '  "enfoque": ', cls: 'k', suffix: '"APIs REST y bases de datos",', suffixCls: 's' },
    { text: '  "busco": ', cls: 'k', suffix: '"Junior / Trainee / pasantía",', suffixCls: 's' },
    { text: '  "disponible": ', cls: 'k', suffix: 'true', suffixCls: 'b' },
    { text: '}', cls: '' }
  ];

  function renderTerminalInstant() {
    if (!terminalBody) return;
    terminalBody.innerHTML = terminalLines
      .map((line) => {
        const main = line.cls ? `<span class="${line.cls}">${line.text}</span>` : line.text;
        const suffix = line.suffix ? `<span class="${line.suffixCls}">${line.suffix}</span>` : '';
        return main + suffix;
      })
      .join('\n');
  }

  async function typeTerminal() {
    if (!terminalBody) return;
    terminalBody.innerHTML = '';

    for (const line of terminalLines) {
      const lineEl = document.createElement('div');
      terminalBody.appendChild(lineEl);

      const full = line.text + (line.suffix || '');
      let shown = '';
      for (let i = 0; i < full.length; i += 1) {
        shown += full[i];
        // Mientras escribe, se muestra en texto plano; al terminar la línea
        // se reemplaza por la versión con color para no parsear HTML letra a letra.
        lineEl.textContent = shown;
        // eslint-disable-next-line no-await-in-loop
        await new Promise((resolve) => setTimeout(resolve, 10));
      }

      if (line.cls || line.suffixCls) {
        const main = line.cls ? `<span class="${line.cls}">${line.text}</span>` : line.text;
        const suffix = line.suffix ? `<span class="${line.suffixCls}">${line.suffix}</span>` : '';
        lineEl.innerHTML = main + suffix;
      }
    }
  }

  if (prefersReducedMotion) {
    renderTerminalInstant();
  } else {
    typeTerminal();
  }

  // ---------- Menú hamburguesa en móvil ----------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      hamburgerBtn.classList.toggle('active', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerBtn.focus();
      }
    });
  }

  // ---------- Filtro de proyectos ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectRows = document.querySelectorAll('.project-row');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectRows.forEach((row) => {
        const shouldShow = filterValue === 'all' || row.getAttribute('data-category') === filterValue;
        row.classList.toggle('hide', !shouldShow);
      });
    });
  });

  // ---------- Formulario de contacto ----------
  const contactForm = document.getElementById('contact-form');
  const formToast = document.getElementById('form-toast');

  function showFormToast(message, type = 'success') {
    if (!formToast) return;
    formToast.textContent = message;
    formToast.className = `form-toast is-visible ${type}`;
    window.setTimeout(() => formToast.classList.remove('is-visible'), 5000);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Honeypot: si un bot completó este campo oculto, descartamos en silencio.
      const honeypot = contactForm.querySelector('input[name="botcheck"]');
      if (honeypot && honeypot.checked) {
        contactForm.reset();
        return;
      }

      const btnSubmit = contactForm.querySelector('.btn-submit');
      const submitLabel = btnSubmit.querySelector('.submit-label');
      const accessKeyInput = contactForm.querySelector('input[name="access_key"]');
      const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '';
      const contactEmail = contactForm.dataset.email;
      const PLACEHOLDER = '';

      if (!accessKey || accessKey === PLACEHOLDER) {
        const formData = new FormData(contactForm);
        const subject = encodeURIComponent('Consulta desde mi portfolio');
        const body = encodeURIComponent(
          `Nombre: ${formData.get('name')}\nCorreo: ${formData.get('email')}\n\n${formData.get('message')}`
        );
        window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
        return;
      }

      btnSubmit.classList.add('is-loading');
      btnSubmit.disabled = true;

      const formData = new FormData(contactForm);
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();
        if (!response.ok || result.success !== true) {
          throw new Error('Error de envío');
        }
        showFormToast('¡Mensaje enviado con éxito! Te responderé lo antes posible.');
        contactForm.reset();
      } catch (error) {
        showFormToast('No se pudo enviar el mensaje. Inténtalo nuevamente.', 'error');
      } finally {
        btnSubmit.classList.remove('is-loading');
        btnSubmit.disabled = false;
        submitLabel.textContent = 'Enviar mensaje';
      }
    });
  }
});
