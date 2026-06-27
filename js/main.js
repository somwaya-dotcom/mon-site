/* ===== NAVIGATION ===== */
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/* ===== ACTIVE NAV LINK ===== */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ===== SCROLL REVEAL ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const step = Math.ceil(target / (duration / 16));
  let current = 0;

  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(interval);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number[data-target]').forEach(el => counterObserver.observe(el));

/* ===== CONTACT FORM VALIDATION ===== */
const form = document.getElementById('contactForm');

if (form) {
  const fields = {
    nom:     { el: form.querySelector('#nom'),     rule: v => v.trim().length >= 2,    msg: 'Veuillez saisir votre nom (min. 2 caractères).' },
    prenom:  { el: form.querySelector('#prenom'),  rule: v => v.trim().length >= 2,    msg: 'Veuillez saisir votre prénom (min. 2 caractères).' },
    email:   { el: form.querySelector('#email'),   rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Veuillez saisir une adresse e-mail valide.' },
    sujet:   { el: form.querySelector('#sujet'),   rule: v => v !== '',                msg: 'Veuillez sélectionner un sujet.' },
    message: { el: form.querySelector('#message'), rule: v => v.trim().length >= 20,   msg: 'Votre message doit contenir au moins 20 caractères.' },
  };

  function validate(key, value) {
    const { el, rule, msg } = fields[key];
    const group = el.closest('.form-group');
    const errEl = group.querySelector('.form-error');
    const valid = rule(value);
    group.classList.toggle('error', !valid);
    if (errEl) errEl.textContent = msg;
    return valid;
  }

  Object.entries(fields).forEach(([key, { el }]) => {
    el.addEventListener('blur', () => validate(key, el.value));
    el.addEventListener('input', () => {
      if (el.closest('.form-group').classList.contains('error')) {
        validate(key, el.value);
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allValid = true;

    Object.entries(fields).forEach(([key, { el }]) => {
      if (!validate(key, el.value)) allValid = false;
    });

    if (!allValid) return;

    const submitBtn = form.querySelector('.btn-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours…';

    setTimeout(() => {
      form.style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    }, 1200);
  });
}
