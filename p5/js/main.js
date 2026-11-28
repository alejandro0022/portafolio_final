// ===== Velocidad Pura — script.js =====
document.addEventListener('DOMContentLoaded', () => {

  /* --- Navbar: fondo al hacer scroll --- */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Menú hamburguesa --- */
  const burger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (burger) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      })
    );
  }

  /* --- Animación de aparición al hacer scroll --- */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* --- Contador animado de cifras --- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur = 1600, t0 = performance.now();
      const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('es') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  /* --- Filtros de catálogo (Productos) --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('.product-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      products.forEach(card => {
        const show = cat === 'todos' || card.dataset.category === cat;
        card.classList.toggle('hide', !show);
      });
    });
  });

  /* --- Formulario de contacto --- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const msg = document.querySelector('.form-msg');
      msg.classList.add('show');
      form.reset();
      setTimeout(() => msg.classList.remove('show'), 6000);
    });
  }

  /* --- Año dinámico en footer --- */
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
});

/* Una sola página: los apartados se muestran con CSS (:target), sin recargar ni abrir pestañas */
  (function () {
    var names = ['inicio', 'nosotros', 'productos', 'clientes', 'contacto'];
    var titles = { inicio: 'Inicio', nosotros: 'Nosotros', productos: 'Productos', clientes: 'Clientes', contacto: 'Contacto' };

    function current() {
      var n = location.hash.slice(1);
      return names.indexOf(n) > -1 ? n : 'inicio';
    }
    function update() {
      var name = current();
      document.title = titles[name] + ' | Velocidad Pura — Todo sobre Fórmula 1';
      document.querySelectorAll('.nav-links a').forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + name);
      });
      document.querySelectorAll('.nav-links, .hamburger').forEach(function (el) { el.classList.remove('open'); });
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      requestAnimationFrame(function () {
        document.getElementById(name).querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
        window.dispatchEvent(new Event('scroll'));
      });
    }

    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var name = a.getAttribute('href').slice(1);
      e.preventDefault();                          // nunca abrir otra pestaña/ventana
      if (names.indexOf(name) === -1) return;      // enlaces "#" vacíos (redes sociales)
      if (location.hash === '#' + name) update(); else location.hash = name;
    });
    window.addEventListener('hashchange', update);
    update();

    var form = document.getElementById('contact-form');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('form-msg').classList.add('show');
      form.reset();
    });
  })();