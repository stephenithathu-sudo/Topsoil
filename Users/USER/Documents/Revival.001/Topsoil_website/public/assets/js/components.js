/**
 * TOPSOIL PAVING — Shared HTML Components
 * Inject header/footer into every page.
 */

const HEADER_HTML = `
<header class="site-header" role="banner">
  <div class="container">
    <div class="header-inner">
      <a href="index.html" class="site-logo" aria-label="Topsoil Paving — Home">
      <img
        src="assets/images/topsoil-logo.png"
        alt="Topsoil Paving"
        class="logo-image"
        >
      </a>

      <nav class="site-nav" aria-label="Main navigation">
        <a href="index.html"   class="nav-link">Home</a>
        <a href="about.html"   class="nav-link">About</a>
        <a href="products.html" class="nav-link">Products</a>
        <a href="projects.html" class="nav-link">Projects</a>
        <a href="services.html" class="nav-link">Services</a>
        <a href="contact.html"  class="nav-link">Contact</a>
        <a href="contact.html"  class="btn btn--primary nav-cta">Request a Quote</a>
      </nav>

      <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="3" y1="6"  x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>
  </div>
</header>

<!-- Mobile nav -->
<div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Navigation menu" aria-hidden="true">
  <div class="mobile-nav-overlay" id="mobile-nav-overlay"></div>
  <div class="mobile-nav-panel">
    <div class="mobile-nav-header">
      <a href="index.html" class="site-logo">
        <img
        src="assets/images/topsoil-logo.png"
        alt="Topsoil Paving"
        class="logo-image"
        >
      </a>
      <button class="mobile-nav-close" id="mobile-nav-close" aria-label="Close menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
    <nav class="mobile-nav-links" aria-label="Mobile navigation">
      <a href="index.html"    class="mobile-nav-link">Home</a>
      <a href="about.html"    class="mobile-nav-link">About</a>
      <a href="products.html" class="mobile-nav-link">Products</a>
      <a href="projects.html" class="mobile-nav-link">Projects</a>
      <a href="services.html" class="mobile-nav-link">Services</a>
      <a href="contact.html"  class="mobile-nav-link">Contact</a>
    </nav>
    <div class="mobile-nav-footer">
      <a href="contact.html" class="btn btn--primary" style="width:100%;justify-content:center">Request a Quote</a>
    </div>
  </div>
</div>`;

const FOOTER_HTML = `
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="site-logo">
         <img
        src="assets/images/topsoil-logo-white.png"
        alt="Topsoil Paving"
        class="logo-image"
        >
        </a>
        <p class="footer-desc">Manufacturer and supplier of precast concrete paving products for residential, commercial, and infrastructure projects across Kenya.</p>
        <div class="footer-social">
          <a href="#" class="social-link" aria-label="Instagram" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="#" class="social-link" aria-label="Facebook" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          </a>
          <a href="#" class="social-link" aria-label="LinkedIn" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h4>Company</h4>
        <ul class="footer-links">
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="projects.html">Projects</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Products</h4>
        <ul class="footer-links">
          <li><a href="products.html?category=Paving+Blocks">Paving Blocks</a></li>
          <li><a href="products.html?category=Kerbstones">Kerbstones</a></li>
          <li><a href="products.html?category=Paving+Slabs">Paving Slabs</a></li>
          <li><a href="products.html?category=Concrete+Blocks">Concrete Blocks</a></li>
          <li><a href="products.html">View All</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Contact</h4>
        <ul class="footer-links">
          <li><a href="tel:[+254XXXXXXXXX]">[+254 XXX XXX XXX]</a></li>
          <li><a href="mailto:[info@example.co.ke]">[info@example.co.ke]</a></li>
          <li>[Location, Nairobi]</li>
          <li style="color:rgba(255,255,255,.4);font-size:.8rem">Mon–Fri: 7:30 am – 5:00 pm</li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copy">&copy; <span id="footer-year"></span> Topsoil Paving. All rights reserved.</p>
      <div class="footer-legal">
        <a href="#">Privacy Policy</a>
      </div>
    </div>
  </div>
</footer>`;

const LIGHTBOX_HTML = `
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" aria-hidden="true">
  <button class="lightbox-close" id="lightbox-close" aria-label="Close image viewer">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  </button>
  <button class="lightbox-nav lightbox-nav--prev" id="lightbox-prev" aria-label="Previous image">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="15,18 9,12 15,6"/>
    </svg>
  </button>
  <img class="lightbox-img" src="" alt="" />
  <button class="lightbox-nav lightbox-nav--next" id="lightbox-next" aria-label="Next image">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="9,18 15,12 9,6"/>
    </svg>
  </button>
  <p class="lightbox-caption"></p>
</div>`;

const WHATSAPP_HTML = `
<a href="#" class="whatsapp-float" data-number="[+254XXXXXXXXX]" data-message="Hello, I would like to enquire about your paving products." aria-label="Chat on WhatsApp" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
  <span class="wa-label">WhatsApp</span>
</a>`;

// ── Inject into page ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Header
  const headerPlaceholder = document.getElementById('site-header-placeholder');
  if (headerPlaceholder) headerPlaceholder.outerHTML = HEADER_HTML;

  // Footer
  const footerPlaceholder = document.getElementById('site-footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.outerHTML = FOOTER_HTML;

  // Lightbox
  if (!document.getElementById('lightbox')) {
    document.body.insertAdjacentHTML('beforeend', LIGHTBOX_HTML);
  }

  // WhatsApp
  if (!document.querySelector('.whatsapp-float')) {
    document.body.insertAdjacentHTML('beforeend', WHATSAPP_HTML);
  }

  // Footer year
  const fy = document.getElementById('footer-year');
  if (fy) fy.textContent = new Date().getFullYear();
});
