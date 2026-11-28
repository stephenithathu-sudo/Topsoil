/**
 * TOPSOIL PAVING — Data Access Layer
 * -----------------------------------
 * All API calls go through this module.
 * Uses the current origin by default. Set TOPSOIL_API_BASE before this file
 * only when the website and API are deployed on different origins.
 * Falls back to sample data when a public catalogue request fails.
 */

// ── Configuration ─────────────────────────────────────────────
const API_BASE = typeof TOPSOIL_API_BASE !== 'undefined' ? TOPSOIL_API_BASE : '';

// ── Mock Data ──────────────────────────────────────────────────
// Mirrors the FastAPI response shapes.
// Replace with real API data once backend is live.

const MOCK_PRODUCTS = [
  {
    id: 1,
    slug: 'standard-interlocking-paving-blocks',
    name: 'Standard Interlocking Paving Blocks',
    product_code: 'TPB-STD-200',
    category: 'Paving Blocks',
    short_description: 'Durable interlocking concrete paving blocks for driveways, walkways, and commercial areas.',
    description: 'Our standard interlocking paving blocks are manufactured from high-quality precast concrete. Designed for easy installation and long service life, they interlock to distribute load evenly and resist displacement over time.',
    dimensions: '200 × 100 × 60 mm',
    thickness: '60 mm',
    colour_options: ['Natural Grey', 'Charcoal', 'Red/Terracotta'],
    finish: 'Textured',
    measurement_unit: 'per piece',
    price: null,
    price_type: 'quote',
    applications: ['Driveways', 'Walkways', 'Commercial paving', 'Parking areas'],
    main_image: 'assets/images/interlocking-black.jpg',
    gallery_images: ['assets/images/interlocking-black.jpg', 'assets/images/interlocking-red.jpg'],
    is_published: true
  },
  {
    id: 2,
    slug: 'red-interlocking-paving-blocks',
    name: 'Interlocking Paving Blocks — Red',
    product_code: 'TPB-RED-200',
    category: 'Paving Blocks',
    short_description: 'Vibrant red interlocking concrete blocks, ideal for decorative paving and high-visibility areas.',
    description: 'Available in a distinctive red finish, these interlocking paving blocks provide the same structural performance as our standard range with enhanced visual appeal.',
    dimensions: '200 × 100 × 60 mm',
    thickness: '60 mm',
    colour_options: ['Red/Terracotta', 'Orange'],
    finish: 'Textured',
    measurement_unit: 'per piece',
    price: null,
    price_type: 'quote',
    applications: ['Driveways', 'Pedestrian plazas', 'Decorative paving'],
    main_image: 'assets/images/interlocking-red.jpg',
    gallery_images: ['assets/images/interlocking-red.jpg', 'assets/images/interlocking-black.jpg'],
    is_published: true
  },
  {
    id: 3,
    slug: 'precast-kerbstones',
    name: 'Precast Concrete Kerbstones',
    product_code: 'TKS-STD-150',
    category: 'Kerbstones',
    short_description: 'Standard precast kerbstones for road edging, drainage channels, and boundary definition.',
    description: 'Our precast concrete kerbstones provide clean, durable kerb lines for roads, car parks, driveways, and landscaping projects. Available in standard profiles.',
    dimensions: '450 × 150 × 300 mm',
    thickness: '150 mm',
    colour_options: ['Natural Grey'],
    finish: 'Smooth',
    measurement_unit: 'per piece',
    price: null,
    price_type: 'quote',
    applications: ['Road edging', 'Driveway edging', 'Car parks', 'Landscaping'],
    main_image: 'assets/images/kerbstones.jpg',
    gallery_images: ['assets/images/kerbstones.jpg'],
    is_published: true
  },
  {
    id: 4,
    slug: 'concrete-paving-slabs',
    name: 'Concrete Paving Slabs',
    product_code: 'TPS-600-50',
    category: 'Paving Slabs',
    short_description: 'Large-format precast concrete slabs for patios, pathways, and commercial paving.',
    description: 'Our concrete paving slabs offer a smooth, flat surface suitable for pedestrian areas, terraces, and light-vehicle applications. Available in multiple sizes.',
    dimensions: '600 × 600 × 50 mm',
    thickness: '50 mm',
    colour_options: ['Natural Grey', 'Buff'],
    finish: 'Smooth / Brushed',
    measurement_unit: 'per piece',
    price: null,
    price_type: 'quote',
    applications: ['Patios', 'Pathways', 'Public spaces', 'Poolside paving'],
    main_image: 'assets/images/paving-blocks.jpg',
    gallery_images: ['assets/images/paving-blocks.jpg'],
    is_published: true
  },
  {
    id: 5,
    slug: 'kerb-slabs',
    name: 'Kerb Slabs',
    product_code: 'TKL-STD-900',
    category: 'Kerbstones',
    short_description: 'Flat precast kerb slabs for drainage channels, channel lining, and transitions.',
    description: 'Kerb slabs are used to create clean transitions between paved surfaces and landscaped areas. They are also used for channel lining and drainage management.',
    dimensions: '900 × 300 × 80 mm',
    thickness: '80 mm',
    colour_options: ['Natural Grey'],
    finish: 'Smooth',
    measurement_unit: 'per piece',
    price: null,
    price_type: 'quote',
    applications: ['Drainage channels', 'Kerb transitions', 'Channel lining'],
    main_image: 'assets/images/kerb-slabs.jpg',
    gallery_images: ['assets/images/kerb-slabs.jpg', 'assets/images/kerbstones.jpg'],
    is_published: true
  },
  {
    id: 6,
    slug: 'concrete-blocks',
    name: 'Concrete Hollow Blocks',
    product_code: 'TCB-150-400',
    category: 'Concrete Blocks',
    short_description: 'Standard hollow concrete blocks for walling, boundary construction, and infrastructure.',
    description: 'Our precast hollow concrete blocks are manufactured to consistent dimensions for efficient walling and boundary construction. Available in various strengths.',
    dimensions: '400 × 200 × 150 mm',
    thickness: '150 mm',
    colour_options: ['Natural Grey'],
    finish: 'Standard',
    measurement_unit: 'per piece',
    price: null,
    price_type: 'quote',
    applications: ['Boundary walls', 'Retaining walls', 'Building construction'],
    main_image: 'assets/images/paving-blocks.jpg',
    gallery_images: ['assets/images/paving-blocks.jpg'],
    is_published: true
  }
];

const MOCK_PROJECTS = [
  {
    id: 1,
    slug: 'residential-driveway-karen',
    title: 'Residential Driveway — Karen',
    category: 'Residential',
    location: 'Karen, Nairobi',
    completion_date: '2024',
    summary: 'Complete driveway and parking area paving using interlocking concrete blocks.',
    description: 'Supply and installation of interlocking paving blocks for a residential compound driveway and parking bay in Karen, Nairobi. The project required precise cutting and laying to match the existing landscape design.',
    scope_of_work: 'Supply, cutting, and laying of interlocking paving blocks; sand-bedding preparation; edge restraint installation.',
    materials_used: ['Standard Interlocking Paving Blocks', 'Precast Kerbstones'],
    cover_image: 'assets/images/interlocking-black.jpg',
    gallery_images: ['assets/images/interlocking-black.jpg', 'assets/images/paving-blocks.jpg'],
    is_published: true
  },
  {
    id: 2,
    slug: 'commercial-parking-westlands',
    title: 'Commercial Parking — Westlands',
    category: 'Commercial',
    location: 'Westlands, Nairobi',
    completion_date: '2024',
    summary: 'Large-scale paving of a commercial car park with high-strength interlocking blocks.',
    description: 'Supply of high-strength interlocking paving blocks for a multi-bay commercial parking facility in Westlands. Project involved over 2,000 m² of paving.',
    scope_of_work: 'Product supply; specification consultation; phased delivery.',
    materials_used: ['Standard Interlocking Paving Blocks', 'Kerb Slabs'],
    cover_image: 'assets/images/interlocking-red.jpg',
    gallery_images: ['assets/images/interlocking-red.jpg', 'assets/images/interlocking-black.jpg'],
    is_published: true
  },
  {
    id: 3,
    slug: 'road-kerbing-thika-road',
    title: 'Road Kerbing — Thika Road',
    category: 'Infrastructure',
    location: 'Thika Road, Nairobi',
    completion_date: '2023',
    summary: 'Supply of precast kerbstones for a road-improvement scheme along Thika Road.',
    description: 'Large-volume supply of precast concrete kerbstones and kerb slabs for a road-improvement and drainage project. Delivery was coordinated in stages to match construction progress.',
    scope_of_work: 'Bulk supply; logistics coordination; on-site delivery scheduling.',
    materials_used: ['Precast Kerbstones', 'Kerb Slabs'],
    cover_image: 'assets/images/kerb-slabs.jpg',
    gallery_images: ['assets/images/kerb-slabs.jpg', 'assets/images/kerbstones.jpg'],
    is_published: true
  },
  {
    id: 4,
    slug: 'estate-pathways-runda',
    title: 'Estate Pathways — Runda',
    category: 'Residential',
    location: 'Runda, Nairobi',
    completion_date: '2023',
    summary: 'Pedestrian pathway paving throughout a residential estate using paving slabs and blocks.',
    description: 'Supply of paving slabs and interlocking blocks for pedestrian pathways within a gated residential estate in Runda. The works included footpaths, garden edging, and entrance paving.',
    scope_of_work: 'Supply; specification input; delivery in multiple phases.',
    materials_used: ['Concrete Paving Slabs', 'Standard Interlocking Paving Blocks', 'Precast Kerbstones'],
    cover_image: 'assets/images/paving-blocks.jpg',
    gallery_images: ['assets/images/paving-blocks.jpg', 'assets/images/interlocking-black.jpg'],
    is_published: true
  }
];

const MOCK_SERVICES = [
  {
    id: 1,
    slug: 'product-supply',
    title: 'Precast Product Supply',
    icon: 'supply',
    short_description: 'Supply of precast concrete paving products for projects of all sizes, from single units to bulk orders.',
    description: 'We supply interlocking paving blocks, kerbstones, paving slabs, kerb slabs, and concrete blocks directly from our production facility. Orders can be collected or delivered to site.',
    what_to_expect: ['Site visit or remote product consultation', 'Product samples available', 'Scheduled delivery to site', 'Technical data sheets provided'],
    related_products: ['Paving Blocks', 'Kerbstones', 'Paving Slabs']
  },
  {
    id: 2,
    slug: 'delivery-logistics',
    title: 'Delivery & Logistics',
    icon: 'delivery',
    short_description: 'Scheduled delivery of precast paving products to sites across Nairobi and surrounding areas.',
    description: 'We coordinate delivery of paving products to your project site using our logistics network. We can schedule phased deliveries to match your construction programme.',
    what_to_expect: ['Flexible delivery scheduling', 'Phased delivery available', 'Site access coordination', 'Delivery confirmation and documentation'],
    related_products: []
  },
  {
    id: 3,
    slug: 'technical-consultation',
    title: 'Technical Consultation',
    icon: 'consult',
    short_description: 'Product selection and specification guidance for architects, engineers, contractors, and developers.',
    description: 'Our team can assist with product selection, specification writing, and quantities estimation. We work with architects, quantity surveyors, and contractors.',
    what_to_expect: ['Product specification advice', 'Quantity calculation assistance', 'Technical data sheets', 'Sample provision'],
    related_products: []
  }
];

const MOCK_COMPANY = {
  name: '[Company Name — Placeholder]',
  tagline: 'Precast Paving Manufacturer & Supplier',
  short_description: 'A Nairobi-based manufacturer and supplier of precast concrete paving products. We supply interlocking paving blocks, kerbstones, paving slabs, and concrete blocks for residential, commercial, and infrastructure projects.',
  phone: '[+254 XXX XXX XXX]',
  email: '[info@example.co.ke]',
  whatsapp: '[+254XXXXXXXXX]',
  address: '[Location, Nairobi, Kenya]',
  hours: 'Mon–Fri: 7:30 am – 5:00 pm | Sat: 8:00 am – 1:00 pm',
  social: {
    instagram: '#',
    facebook: '#',
    linkedin: '#'
  }
};

// ── API helpers ────────────────────────────────────────────────

async function apiFetch(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || `Request failed: ${res.status}`);
  }
  return res.json();
}

function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function mapProduct(product) {
  const categories = {
    blocks: 'Paving Blocks',
    kerb: 'Kerbstones',
    services: 'Services',
    other: 'Other'
  };
  const images = {
    blocks: 'assets/images/paving-blocks.jpg',
    kerb: 'assets/images/kerbstones.jpg',
    services: 'assets/images/site-ref.jpg',
    other: 'assets/images/paving-blocks.jpg'
  };
  const image = product.image_url || images[product.category] || images.other;
  return {
    id: product.id,
    slug: `${slugify(product.name || 'product')}-${product.id}`,
    name: product.name,
    product_code: product.tag || '',
    category: categories[product.category] || product.category || 'Other',
    short_description: product.description || '',
    description: product.description || '',
    measurement_unit: product.measurement || '',
    price: product.price || '',
    main_image: image,
    gallery_images: image ? [image] : [],
    is_published: product.is_active !== false
  };
}

function mapProject(project) {
  const image = project.image_url || 'assets/images/site-ref.jpg';
  return {
    id: project.id,
    slug: `${slugify(project.title || 'project')}-${project.id}`,
    title: project.title,
    category: project.project_type || 'Project',
    location: project.location || '',
    completion_date: project.completed_at ? String(project.completed_at).slice(0, 10) : '',
    summary: project.description || '',
    description: project.description || '',
    cover_image: image,
    gallery_images: [image],
    is_published: true
  };
}

// ── Public API functions ───────────────────────────────────────

/**
 * Get all published products.
 * GET /api/products
 */

// NEW — matches your router prefix /api/products
async function getProducts(params = {}) {
  const qs = new URLSearchParams();
  if (params.category) qs.set('category', params.category);
  if (params.search)   qs.set('search', params.search);
  qs.set('active_only', 'false');  // show all to public (filter is_active yourself)
  
  try {
    const res = await fetch(`${API_BASE}/api/products?${qs}`);
    if (!res.ok) throw new Error(res.status);
    const json = await res.json();
    // Normalize field names to what the frontend expects
    return (json.items || json).map(normalizeProduct);
  } catch (e) {
    console.warn('[API] getProducts failed, using mock:', e.message);
    return MOCK_PRODUCTS;
  }
}

async function getProduct(slugOrId) {
  try {
    // Backend uses integer IDs — if passed a slug, search by name
    const res = await fetch(`${API_BASE}/api/products/${slugOrId}`);
    if (!res.ok) throw new Error(res.status);
    return normalizeProduct(await res.json());
  } catch {
    return MOCK_PRODUCTS.find(p => p.slug === slugOrId || String(p.id) === String(slugOrId)) || null;
  }
}

// Add this normalizer — maps backend field names → frontend field names
function normalizeProduct(p) {
  return {
    ...p,
    // Image
    main_image:        p.image_url      || p.main_image      || null,
    gallery_images:    p.gallery_images || (p.image_url ? [p.image_url] : []),
    // Status
    is_published:      p.is_active      ?? p.is_published     ?? false,
    // Slug — backend has no slug, use id as fallback
    slug:              p.slug           || String(p.id),
    // Description
    short_description: p.short_description || p.description || '',
    // Arrays — guard against null
    colour_options:    p.colour_options  || [],
    applications:      p.applications   || [],
  };
}

/**
 * Get a single product by slug.
 * GET /api/products/{slug}
 */
async function getProduct(slug) {
  const products = await getProducts();
  return products.find(p => p.slug === slug || p.id === parseInt(slug, 10)) || null;
}

/**
 * Get product categories with counts.
 * Derive categories from the public product list.
 */
async function getCategories() {
  const products = await getProducts();
  const counts = {};
  products.forEach(p => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

/**
 * Get all published projects.
 * GET /api/projects
 */
async function getProjects({ category = '', featured = false } = {}) {
  try {
    const response = await apiFetch(featured ? '/api/projects/featured' : '/api/projects');
    const records = Array.isArray(response) ? response : response.items;
    if (!Array.isArray(records)) throw new Error('Projects API returned an invalid response.');
    let results = records.map(mapProject);
    if (category) results = results.filter(p => p.category === category);
    return results;
  } catch (error) {
    console.warn('Unable to load projects from the CMS API; using sample projects.', error);
    let results = MOCK_PROJECTS.filter(p => p.is_published);
    if (category) results = results.filter(p => p.category === category);
    return results;
  }
}

/**
 * Get a single project by slug.
 * GET /api/projects/{slug}
 */
async function getProject(slug) {
  const projects = await getProjects();
  return projects.find(p => p.slug === slug || p.id === parseInt(slug, 10)) || null;
}

/**
 * Get local service copy; services are not managed by the CMS API.
 */
async function getServices() {
  return MOCK_SERVICES;
}

/**
 * Get local company copy; company details are not managed by the CMS API.
 */
async function getCompanyInfo() {
  return MOCK_COMPANY;
}

/**
 * Submit enquiry.
 * POST /api/enquiries
 */
async function submitEnquiry(payload) {
  const details = [
    payload.message,
    payload.quantity ? `Quantity required: ${payload.quantity}` : '',
    payload.project_type ? `Project type: ${payload.project_type}` : ''
  ].filter(Boolean).join('\n\n');
  return apiFetch('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify({
      name: payload.name || payload.full_name,
      phone: payload.phone || null,
      email: payload.email || null,
      service: payload.service || payload.product_of_interest || null,
      location: payload.location || payload.delivery_location || null,
      message: details || null
    })
  });
}

// ── URL helpers ────────────────────────────────────────────────
// In api.js, update productUrl to use id when no slug
function productUrl(p) {
  const key = p.slug && isNaN(p.slug) ? `slug=${p.slug}` : `slug=${p.id}`;
  return `product-details.html?${key}`;
}
function projectUrl(project) {
  return `project-details.html?slug=${project.slug}`;
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}
