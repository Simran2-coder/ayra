/* ============================================
   AYRA SKINCARE – script.js
   All Interactive Features
   ============================================ */

/* ── DOM Ready ─────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initThemeToggle();
  initScrollReveal();
  initRippleButtons();
  initSmoothScroll();
  initNewsletter();

  // Page-specific inits
  if (document.querySelector('.carousel-track'))   initCarousel();
  if (document.querySelector('.contact-form'))     initContactForm();
  if (document.querySelector('.modal-overlay'))    initProductModals();
  if (document.querySelector('.add-to-cart'))      initCartButtons();
  if (document.querySelector('.hero'))             initHeroParallax();

  setActiveNavLink();
  initPageTransition();
});

/* ══════════════════════════════════════════════
   NAVBAR – scroll effect + hamburger
══════════════════════════════════════════════ */
function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (!navbar) return;

  // Scroll effect
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger toggle
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      }
    });
  }
}

/* ── Set active nav link ───────────────────── */
function setActiveNavLink() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === page) {
      a.classList.add('active');
    }
  });
}

/* ══════════════════════════════════════════════
   THEME TOGGLE – dark / light pastel
══════════════════════════════════════════════ */
function initThemeToggle() {
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  const saved = localStorage.getItem('ayra-theme') || 'light';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(current);
    localStorage.setItem('ayra-theme', current);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* ══════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════ */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════
   RIPPLE EFFECT ON BUTTONS
══════════════════════════════════════════════ */
function initRippleButtons() {
  document.querySelectorAll('.btn, .btn-cart').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top:  ${e.clientY - rect.top  - size / 2}px;
      `;
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* ══════════════════════════════════════════════
   SMOOTH SCROLL for anchor links
══════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ══════════════════════════════════════════════
   HERO PARALLAX
══════════════════════════════════════════════ */
function initHeroParallax() {
  const heroImg = document.querySelector('.hero-image-wrap img');
  if (!heroImg) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    heroImg.style.transform = `translateY(${scrollY * 0.3}px)`;
  }, { passive: true });
}

/* ══════════════════════════════════════════════
   CART COUNTER
══════════════════════════════════════════════ */
let cartCount = 0;

function initCartButtons() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
      const name = this.dataset.product || 'Product';
      cartCount++;
      updateCartBadge();
      showToast(`🛒 "${name}" added to cart!`);
      this.textContent = '✓ Added!';
      this.style.background = 'linear-gradient(135deg, #6BCBA0, #4DAE88)';
      setTimeout(() => {
        this.textContent = 'Add to Cart';
        this.style.background = '';
      }, 2000);
    });
  });
}

function updateCartBadge() {
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = cartCount;
    badge.classList.add('bump');
    badge.addEventListener('animationend', () => badge.classList.remove('bump'), { once: true });
  });
}

/* ══════════════════════════════════════════════
   PRODUCT MODAL
══════════════════════════════════════════════ */
function initProductModals() {
  const overlay = document.querySelector('.modal-overlay');
  const modalImg  = overlay.querySelector('.modal-image img');
  const modalName = overlay.querySelector('.modal-name');
  const modalPrice= overlay.querySelector('.modal-price');
  const modalDesc = overlay.querySelector('.modal-desc');
  const modalTags = overlay.querySelector('.modal-tags');
  const closeBtn  = overlay.querySelector('.modal-close');
  const modalCartBtn = overlay.querySelector('.modal-cart-btn');

  function openModal(card) {
    modalImg.src    = card.dataset.img    || '';
    modalImg.alt    = card.dataset.name   || '';
    modalName.textContent  = card.dataset.name  || '';
    modalPrice.textContent = card.dataset.price || '';
    modalDesc.textContent  = card.dataset.desc  || '';

    // Tags
    const tags = (card.dataset.tags || '').split(',').filter(Boolean);
    modalTags.innerHTML = tags.map(t => `<span class="modal-tag">${t.trim()}</span>`).join('');

    if (modalCartBtn) {
      modalCartBtn.dataset.product = card.dataset.name;
    }

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.product-card[data-name]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.classList.contains('add-to-cart') && !e.target.classList.contains('product-wishlist')) {
        openModal(card);
      }
    });
  });

  closeBtn?.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Modal cart button
  modalCartBtn?.addEventListener('click', function () {
    const name = this.dataset.product || 'Product';
    cartCount++;
    updateCartBadge();
    showToast(`🛒 "${name}" added to cart!`);
    closeModal();
  });
}

/* ══════════════════════════════════════════════
   TESTIMONIAL CAROUSEL
══════════════════════════════════════════════ */
function initCarousel() {
  const track  = document.querySelector('.carousel-track');
  const slides = track?.querySelectorAll('.testimonial-slide');
  const dots   = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');

  if (!track || !slides?.length) return;

  let current = 0;
  let autoTimer;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() {
    autoTimer = setInterval(next, 5000);
  }

  function stopAuto() { clearInterval(autoTimer); }

  nextBtn?.addEventListener('click', () => { next(); stopAuto(); startAuto(); });
  prevBtn?.addEventListener('click', () => { prev(); stopAuto(); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); stopAuto(); startAuto(); });
  });

  // Touch / swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    stopAuto(); startAuto();
  });

  goTo(0);
  startAuto();
}

/* ══════════════════════════════════════════════
   CONTACT FORM VALIDATION
══════════════════════════════════════════════ */
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Name
    const nameField = form.querySelector('#name');
    if (nameField && nameField.value.trim().length < 2) {
      setError(nameField, 'Please enter your full name.');
      valid = false;
    } else if (nameField) clearError(nameField);

    // Email
    const emailField = form.querySelector('#email');
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField && !emailReg.test(emailField.value.trim())) {
      setError(emailField, 'Enter a valid email address.');
      valid = false;
    } else if (emailField) clearError(emailField);

    // Phone (optional but validate format if filled)
    const phoneField = form.querySelector('#phone');
    if (phoneField && phoneField.value.trim() && !/^[+\d\s()-]{7,15}$/.test(phoneField.value.trim())) {
      setError(phoneField, 'Enter a valid phone number.');
      valid = false;
    } else if (phoneField) clearError(phoneField);

    // Message
    const msgField = form.querySelector('#message');
    if (msgField && msgField.value.trim().length < 10) {
      setError(msgField, 'Message must be at least 10 characters.');
      valid = false;
    } else if (msgField) clearError(msgField);

    if (valid) {
      showToast('✨ Message sent! We\'ll get back to you soon.');
      form.reset();
    }
  });

  // Real-time validation
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      if (field.parentElement.classList.contains('has-error')) {
        clearError(field);
      }
    });
  });
}

function setError(field, msg) {
  const group = field.parentElement;
  group.classList.add('has-error');
  let err = group.querySelector('.error-msg');
  if (!err) {
    err = document.createElement('span');
    err.classList.add('error-msg');
    group.appendChild(err);
  }
  err.textContent = msg;
  err.style.display = 'block';
}

function clearError(field) {
  const group = field.parentElement;
  group.classList.remove('has-error');
  const err = group.querySelector('.error-msg');
  if (err) err.style.display = 'none';
}

/* ══════════════════════════════════════════════
   NEWSLETTER FORM
══════════════════════════════════════════════ */
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = this.querySelector('input[type="email"]');
      const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!input || !emailReg.test(input.value.trim())) {
        showToast('⚠️ Please enter a valid email address.');
        return;
      }

      showToast('💌 Thank you for subscribing to Ayra!');
      input.value = '';
    });
  });
}

/* ══════════════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════════════ */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.classList.add('toast');
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span class="toast-icon">✦</span>${message}`;
  toast.classList.add('show');

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ══════════════════════════════════════════════
   PAGE TRANSITION
══════════════════════════════════════════════ */
function initPageTransition() {
  // Create overlay
  let overlay = document.querySelector('.page-transition');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.classList.add('page-transition');
    document.body.appendChild(overlay);
  }

  // Intercept internal links
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      overlay.classList.add('active');
      setTimeout(() => { window.location.href = href; }, 380);
    });
  });

  // Fade out on load
  window.addEventListener('pageshow', () => {
    overlay.classList.remove('active');
  });
}

/* ══════════════════════════════════════════════
   WISHLIST TOGGLE (heart)
══════════════════════════════════════════════ */
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('product-wishlist')) {
    const btn = e.target;
    const isWished = btn.textContent === '♥';
    btn.textContent = isWished ? '♡' : '♥';
    btn.style.color  = isWished ? ''  : '#E8A0BF';
    showToast(isWished ? '💔 Removed from wishlist' : '♥ Added to wishlist!');
  }
});
