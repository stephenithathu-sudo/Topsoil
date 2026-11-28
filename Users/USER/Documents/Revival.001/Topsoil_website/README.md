# Topsoil Paving — Public Website

A complete, static-first public-facing website for a precast concrete paving manufacturer. Built with vanilla HTML5, CSS3, and JavaScript — no frontend framework required.

---

## Project Structure

```
topsoil-website/
├── public/                   # All web-served files
│   ├── index.html            # Homepage
│   ├── products.html         # Product catalogue (search + filter + pagination)
│   ├── product-details.html  # Single product (loaded via ?slug=)
│   ├── projects.html         # Projects portfolio
│   ├── project-details.html  # Single project (loaded via ?slug=)
│   ├── services.html         # Services page
│   ├── about.html            # About Us
│   ├── contact.html          # Contact + quotation form
│   ├── admin/
│   │   └── index.html        # Static-host fallback; FastAPI serves the CMS at /admin
│   ├── sitemap.xml           # Replace [yourdomain.co.ke] before deploying
│   ├── robots.txt            # Disallows /admin/; update Sitemap URL
│   └── assets/
│       ├── css/
│       │   ├── styles.css    # Full design system (tokens, components)
│       │   └── responsive.css # Media queries (1024px, 768px, 480px)
│       ├── js/
│       │   ├── api.js        # Data access layer + mock data fallback
│       │   ├── components.js # Shared header/footer/lightbox/WhatsApp injection
│       │   ├── main.js       # Global behaviours (nav, scroll, toast, lazy load)
│       │   ├── gallery.js    # Keyboard-navigable lightbox
│       │   └── forms.js      # Form validation + enquiry submission
│       └── images/           # Optimised product photography (JPEG, ≤1200px wide)
│           ├── hero-paving.jpg
│           ├── interlocking-black.jpg
│           ├── interlocking-red.jpg
│           ├── kerb-slabs.jpg
│           ├── kerbstones.jpg
│           └── paving-blocks.jpg
├── .env.example              # Frontend config reference (no secrets)
└── README.md                 # This file
```

---

## Quick Start (Local Development)

To use the live catalogue, enquiry form, and CMS, start the FastAPI app from
`topsoil_cms_new`. It serves this `public/` folder and the admin UI on the same
origin:

```powershell
cd ..\..\topsoil_cms_new
.\venv312\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

Open `http://localhost:8000/` for the website and `http://localhost:8000/admin`
for the CMS. The site also has sample-data fallbacks when the API is unavailable.

---

## Connecting to the FastAPI Backend

The API base URL is configured in `public/assets/js/api.js`:

```js
const API_BASE = typeof TOPSOIL_API_BASE !== 'undefined' ? TOPSOIL_API_BASE : '';
```

Leave it unset when FastAPI serves the website, so API requests use the same
origin. If the frontend and API are deployed separately, define the public
`TOPSOIL_API_BASE` before `assets/js/api.js` and configure backend CORS for the
frontend origin.

> Never put database credentials, Cloudinary secrets, JWT secrets, or other
> private keys anywhere in the `public/` directory.

### Backend API endpoints used

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/products` | Active product list (`{ total, items }`) |
| `GET` | `/api/products/{id}` | Product detail |
| `GET` | `/api/projects` | Project list (`{ total, items }`) |
| `GET` | `/api/projects/featured` | Featured homepage projects |
| `GET` | `/api/projects/{id}` | Project detail |
| `POST` | `/api/enquiries` | Save a website enquiry |
| `POST` | `/api/auth/login` | CMS login |
| `GET` | `/api/dashboard` | CMS dashboard |
| `POST`, `PUT`, `DELETE` | `/api/products` and `/api/products/{id}` | Admin product management |
| `POST` | `/api/products/{id}/image` | Product image upload |
| `POST`, `PUT`, `DELETE` | `/api/projects` and `/api/projects/{id}` | Admin project management |
| `POST` | `/api/projects/{id}/image` and `/api/projects/{id}/video` | Project media upload |
| `GET`, `PATCH`, `DELETE` | `/api/enquiries` and `/api/enquiries/{id}` | Admin enquiry management |

The website's `api.js` adapts the backend response fields to the existing
HTML templates and converts contact form fields to the backend enquiry schema.
Product/project detail URLs use generated slugs and resolve records through
their public list endpoints. Services and company text remain website-local
content; they are not editable through this CMS.

---

## Mock Data

When the API is unavailable (network error, server down, 404, etc.), every function in `api.js` automatically falls back to in-file mock data. The fallback is logged to the browser console as:

```
[API] Failed to fetch products, using mock data
```

The mock data lives at the top of `public/assets/js/api.js` in the `MOCK_PRODUCTS`, `MOCK_PROJECTS`, `MOCK_SERVICES`, and `MOCK_COMPANY` arrays/objects. It is clearly separated from the API fetch logic and can be updated independently.

**To test the site with mock data only**, disable the API calls by temporarily setting an invalid `API_BASE`:

```js
const API_BASE = 'http://localhost:9999'; // nothing listening here
```

---

## Placeholder Content

The following values are intentional placeholders that **must be replaced** before going live:

| Placeholder | Location | Replace with |
|---|---|---|
| `[Company Name]` | `components.js` (header/footer), page titles | Real company name |
| `[Location, Nairobi, Kenya]` | `api.js` MOCK_COMPANY, `about.html`, footer | Real physical address |
| `[+254XXXXXXXXX]` | `api.js` MOCK_COMPANY, `components.js`, pages | Real phone number |
| `[info@example.co.ke]` | `api.js` MOCK_COMPANY, `components.js`, pages | Real email address |
| `[yourdomain.co.ke]` | `sitemap.xml`, `robots.txt` | Real domain |
| `[WhatsApp number]` | `components.js` `data-number` attribute | Real WhatsApp number (digits only, e.g. `254722000000`) |
| `[Year Founded]` | `index.html` stats bar | Real founding year |
| `[certifications]` | Spec mentions — not yet in pages | Add if applicable |

The admin placeholder at `/admin/index.html` is intentionally minimal. Replace it with a real CMS login and dashboard when that work is ready.

---

## SEO

- Each page has a `<title>`, `<meta name="description">`, and `<link rel="canonical">`.
- Add `<meta property="og:*">` Open Graph tags to each page when you have a real domain and imagery URL.
- Replace `[yourdomain.co.ke]` in `sitemap.xml` and submit the sitemap to Google Search Console after deployment.
- `robots.txt` disallows `/admin/` to prevent indexing the placeholder page.

---

## Deployment

The entire `public/` directory is static and can be served from any CDN or static hosting provider:

- **Cloudflare Pages** — connect your git repo; build command: none; publish directory: `public`
- **Netlify** — drag-and-drop the `public/` folder or use the CLI
- **Vercel** — `vercel --prod` from the `public/` directory
- **Nginx / Apache** — copy `public/` to your web root; ensure the server serves `index.html` for `/`

For the FastAPI backend, refer to the backend repository's own README.

---

## Browser Support

Targets the two most recent versions of Chrome, Firefox, Safari, and Edge. Uses:
- CSS Custom Properties (variables)
- CSS Grid + Flexbox
- `fetch()` API
- `IntersectionObserver`
- `URLSearchParams`
- `history.replaceState`

No transpilation or bundling needed. No build step.

---

## Design Tokens

All design decisions are expressed as CSS custom properties on `:root` in `styles.css`. Key tokens:

```css
--clr-charcoal:   #1E1E1E   /* Primary dark */
--clr-orange:     #E8650A   /* Accent / CTA */
--clr-concrete:   #6B7280   /* Secondary text */
--font-heading:   'Manrope', sans-serif
--font-body:      'Inter', sans-serif
```

To re-brand, update the `:root` block at the top of `styles.css`.
