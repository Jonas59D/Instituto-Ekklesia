// Instituto Ekklesia - Scripts
document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Hamburger
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    }));
  }

  // Highlight current nav link
  const currentPage = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop().toLowerCase();
    if (href && href === currentPage) a.classList.add('active');
  });

  // Fade-in observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  // Animated counters
  const counters = document.querySelectorAll('[data-count]');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const tick = () => {
        cur += step;
        if (cur >= target) { cur = target; }
        el.textContent = prefix + cur + suffix;
        if (cur < target) requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterIO.observe(c));

  // Contact form (basic validation)
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const nome = (data.get('nome') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const msg = (data.get('mensagem') || '').toString().trim();
      const status = document.querySelector('#form-status');
      if (!nome || !email || !msg) { if (status) status.textContent = 'Por favor preencha todos os campos.'; return; }
      if (!/^\S+@\S+\.\S+$/.test(email)) { if (status) status.textContent = 'E-mail inválido.'; return; }
      if (status) { status.style.color = '#1a7a3c'; status.textContent = 'Mensagem enviada! Em breve entraremos em contato.'; }
      form.reset();
    });
  }

  // Player (visual only)
  const playerBtn = document.querySelector('.player-btn');
  if (playerBtn) {
    playerBtn.addEventListener('click', () => {
      const icon = playerBtn.querySelector('i');
      if (!icon) return;
      const playing = icon.classList.contains('fa-pause');
      icon.classList.toggle('fa-play', playing);
      icon.classList.toggle('fa-pause', !playing);
    });
  }
});
