'use strict';

/* ── Header ────────────────────────────────────────────────── */
function initHeader() {
  const header      = document.querySelector('.site-header');
  const hamburger   = document.querySelector('.hamburger');
  const mobileMenu  = document.querySelector('.mobile-menu');
  const overlay     = document.querySelector('.mobile-menu-overlay');
  const closeBtn    = document.querySelector('.mobile-close');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  function openMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.contains('active') ? closeMenu() : openMenu();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (overlay)  overlay.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('.mobile-nav-links a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }
}

/* ── Active Nav ────────────────────────────────────────────── */
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ── Scroll Reveal ─────────────────────────────────────────── */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => observer.observe(el));
}

/* ── Contact Form ──────────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = localStorage.getItem('siteLang') || 'ar';
    const t = (typeof translations !== 'undefined' && translations[lang]) ? translations[lang] : {};

    const name    = form.querySelector('#f-name')?.value.trim();
    const email   = form.querySelector('#f-email')?.value.trim();
    const message = form.querySelector('#f-msg')?.value.trim();

    if (!name || !email || !message) {
      showFormFeedback(form, t['form.error'] || 'Please fill in all fields.', 'error');
      return;
    }

    const btn = form.querySelector('.btn-primary');
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
      showFormFeedback(form, t['form.success'] || 'Message sent successfully!', 'success');
      form.reset();
      btn.style.opacity = '1';
      btn.disabled = false;
    }, 1200);
  });
}

function showFormFeedback(form, msg, type) {
  let fb = form.querySelector('.form-feedback');
  if (!fb) {
    fb = document.createElement('div');
    fb.className = 'form-feedback';
    fb.style.cssText = `
      padding:1rem 1.5rem; border-radius:10px; margin-top:1rem;
      font-family:var(--font-ar); font-size:0.95rem; font-weight:600;
      transition:all 0.3s ease;
    `;
    form.appendChild(fb);
  }
  fb.textContent = msg;
  fb.style.background = type === 'success' ? 'rgba(226,186,124,0.12)' : 'rgba(220,50,50,0.1)';
  fb.style.border     = type === 'success' ? '1px solid rgba(226,186,124,0.3)' : '1px solid rgba(220,50,50,0.2)';
  fb.style.color      = type === 'success' ? 'var(--gold-light)' : '#e07070';
  fb.style.display    = 'block';
  setTimeout(() => { fb.style.display = 'none'; }, 5000);
}

/* ── Counter animation ─────────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    let current  = 0;
    const step   = target / 60;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current) + suffix;
      if (current >= target) clearInterval(interval);
    }, 20);
  });
}

/* ── Theme Toggle ──────────────────────────────────────────── */
function initThemeToggle() {
  const STORAGE_KEY = 'firnas-theme';
  const body = document.body;

  function updateThemeImages(theme) {
    document.querySelectorAll('[data-dark-src][data-light-src]').forEach(img => {
      img.src = theme === 'light' ? img.dataset.lightSrc : img.dataset.darkSrc;
    });
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      body.classList.add('light-mode');
      body.classList.remove('dark-mode');
    } else {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
    }
    /* Update every toggle icon on the page (header + mobile) */
    document.querySelectorAll('.theme-toggle i').forEach(icon => {
      icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
    updateThemeImages(theme);
  }

  /* Apply saved preference immediately — default to dark */
  const saved = localStorage.getItem(STORAGE_KEY) || 'dark';
  applyTheme(saved);

  /* Wire all toggle buttons */
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = body.classList.contains('light-mode') ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  });
}

/* ── DOM Ready ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeader();
  initScrollReveal();
  initContactForm();
  setActiveNav();

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(statsBar);
  }
});
