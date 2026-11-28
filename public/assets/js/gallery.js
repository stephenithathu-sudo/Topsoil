/**
 * TOPSOIL PAVING — Gallery & Lightbox
 */

const Gallery = (() => {
  let images = [];
  let current = 0;
  let lightbox, lightboxImg, caption;

  function init() {
    lightbox    = document.querySelector('.lightbox');
    lightboxImg = lightbox?.querySelector('.lightbox-img');
    caption     = lightbox?.querySelector('.lightbox-caption');
    if (!lightbox) return;

    document.getElementById('lightbox-close')?.addEventListener('click', close);
    document.getElementById('lightbox-prev')?.addEventListener('click', () => navigate(-1));
    document.getElementById('lightbox-next')?.addEventListener('click', () => navigate(1));
    lightbox.querySelector('.mobile-nav-overlay, .lightbox')?.addEventListener('click', e => {
      if (e.target === lightbox) close();
    });

    lightbox.addEventListener('keydown', e => {
      if (e.key === 'Escape')      close();
      if (e.key === 'ArrowLeft')   navigate(-1);
      if (e.key === 'ArrowRight')  navigate(1);
    });

    // Click on lightbox backdrop
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  }

  function open(imgs, index = 0) {
    images  = imgs;
    current = index;
    show();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.getElementById('lightbox-close')?.focus();
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function navigate(dir) {
    current = (current + dir + images.length) % images.length;
    show();
  }

  function show() {
    if (!lightboxImg) return;
    const item = images[current];
    const src  = typeof item === 'string' ? item : item.src;
    const alt  = typeof item === 'string' ? '' : (item.alt || '');
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    if (caption) caption.textContent = alt || '';

    const prev = lightbox.querySelector('.lightbox-nav--prev');
    const next = lightbox.querySelector('.lightbox-nav--next');
    if (prev) prev.style.display = images.length < 2 ? 'none' : '';
    if (next) next.style.display = images.length < 2 ? 'none' : '';
  }

  /**
   * Attach click-to-open to gallery thumbnails.
   * @param {HTMLElement} container
   * @param {string} imgSelector
   */
  function attachTo(container, imgSelector = '[data-lightbox]') {
    const els = container.querySelectorAll(imgSelector);
    const imgs = Array.from(els).map(el => ({
      src: el.dataset.lightbox || el.src,
      alt: el.alt || el.dataset.alt || ''
    }));
    els.forEach((el, idx) => {
      el.style.cursor = 'zoom-in';
      el.addEventListener('click', () => open(imgs, idx));
    });
  }

  return { init, open, close, attachTo };
})();

document.addEventListener('DOMContentLoaded', () => Gallery.init());
