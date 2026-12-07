/**
 * TOPSOIL PAVING — Main JS
 * ------------------------
 * Global behaviours: header scroll, mobile nav, WhatsApp, toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ── Header scroll behaviour ────────────────────────────────────
  (function () {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // ── Active nav link ────────────────────────────────────────────
  (function () {
    const links = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const page = location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href && (href === page || href.startsWith(page.replace('.html', '')))) {
        link.classList.add('active');
      }
    });
  })();

  // ── Mobile nav ─────────────────────────────────────────────────
  (function () {
    const toggle  = document.getElementById('menu-toggle');
    const closeBtn= document.getElementById('mobile-nav-close');
    const overlay = document.getElementById('mobile-nav-overlay');
    const nav     = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;

    function open() {
      nav.classList.add('open');
      nav.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }
    function close(restoreFocus = true) {
      nav.classList.remove('open');
      nav.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', open);
    closeBtn?.addEventListener('click', () => close());
    overlay?.addEventListener('click', () => close());
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => close(false));
    });

    nav.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && nav.classList.contains('open')) close(false);
    }, { passive: true });
  })();

  // ── WhatsApp float ─────────────────────────────────────────────
  (function () {
    const wa = document.querySelector('.whatsapp-float');
    if (!wa) return;
    const number = wa.dataset.number || '[+254XXXXXXXXX]';
    const message = wa.dataset.message || 'Hello, I would like to enquire about your paving products.';
    wa.href = `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  })();
});

// ── Toast notifications ────────────────────────────────────────
const Toast = (() => {
  let container = document.querySelector('.toast-container');

  function ensureContainer() {
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  }

  function show(message, type = 'info', duration = 4000) {
    ensureContainer();
    const t = document.createElement('div');
    t.className = `toast toast--${type}`;
    t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
    t.textContent = message;

    const dismiss = document.createElement('button');
    dismiss.style.cssText = 'margin-left:auto;opacity:.6;background:none;border:none;color:inherit;cursor:pointer;font-size:1.1em;line-height:1;padding:0 0 0 .75rem';
    dismiss.textContent = '×';
    dismiss.addEventListener('click', () => t.remove());
    t.appendChild(dismiss);

    container.appendChild(t);
    setTimeout(() => t.remove(), duration);
  }

  return { show };
})();

// ── Loading skeleton helper ────────────────────────────────────
function renderSkeletonCards(container, count = 6) {
  container.innerHTML = Array.from({ length: count }, () => `
    <div class="card product-card" aria-hidden="true">
      <div class="product-card__image skeleton"></div>
      <div class="product-card__body" style="gap:.75rem;display:flex;flex-direction:column">
        <div class="skeleton" style="height:.75rem;width:4rem;border-radius:100px"></div>
        <div class="skeleton" style="height:1.25rem;width:80%"></div>
        <div class="skeleton" style="height:.875rem;width:100%"></div>
        <div class="skeleton" style="height:.875rem;width:75%"></div>
      </div>
    </div>
  `).join('');
}

// ── Lazy load images ───────────────────────────────────────────
(function () {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          obs.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));
  } else {
    // Fallback: load all
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
    });
  }
})();

// ── Smooth scroll for anchor links ────────────────────────────
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (target) {
    e.preventDefault();
    const offset = document.querySelector('.site-header')?.offsetHeight || 72;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  }
});
