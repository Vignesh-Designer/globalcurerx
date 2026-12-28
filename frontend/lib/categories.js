export const SITE_URL = 'https://globalcurerx.com';

export const FALLBACK_CATEGORIES = [
  'Medicines',
  'Vitamins & Supplements',
  'Cosmetics & Personal Care',
  'Medical Equipment',
  'Surgical Products',
  'Medical Consumables',
  'Wellness Essentials',
  'Orthopedic Supports',
];

export const CATEGORY_SEO = {
  'medicines': {
    title: 'Medicines Online in Dubai',
    h1: 'Medicines',
    description:
      'Order genuine prescription and over-the-counter medicines online in Dubai, UAE from Global Cure RX Pharmacy with fast WhatsApp ordering and delivery.',
    intro:
      'Browse genuine medicines from Global Cure RX Pharmacy LLC in Dubai. Select what you need, add to cart, and place your order directly via WhatsApp for quick pharmacist follow-up and UAE delivery.',
  },
  'vitamins-supplements': {
    title: 'Vitamins & Supplements in Dubai',
    h1: 'Vitamins & Supplements',
    description:
      'Shop authentic vitamins, minerals, and daily health supplements in Dubai, UAE. Easy WhatsApp ordering and fast delivery from Global Cure RX Pharmacy.',
    intro:
      'Support everyday health and immunity with trusted vitamins and dietary supplements delivered across Dubai and all Emirates. Add products to your cart and order effortlessly on WhatsApp.',
  },
  'cosmetics-personal-care': {
    title: 'Cosmetics & Personal Care in Dubai',
    h1: 'Cosmetics & Personal Care',
    description:
      'Discover dermatologist-trusted skincare, cosmetics, and daily personal care essentials in Dubai, UAE with fast delivery from Global Cure RX Pharmacy.',
    intro:
      'Explore genuine skincare, hygiene, and personal care products sourced from authorized UAE distributors. Browse below and send your order directly on WhatsApp.',
  },
  'medical-equipment': {
    title: 'Medical Equipment in Dubai',
    h1: 'Medical Equipment',
    description:
      'Buy certified home healthcare and clinical medical equipment in Dubai, UAE—including monitors, mobility aids, and diagnostic devices from Global Cure RX Pharmacy.',
    intro:
      'Quality medical equipment and diagnostic devices for clinics, home care, and rehabilitation across Dubai and the UAE. Place your order easily via WhatsApp with expert team support.',
  },
  'surgical-products': {
    title: 'Surgical Products & Instruments Dubai',
    h1: 'Surgical Products',
    description:
      'Shop sterile surgical products, dressings, and clinical instruments in Dubai, UAE. Fast WhatsApp ordering and reliable delivery from Global Cure RX Pharmacy.',
    intro:
      'Trusted surgical products and clinical supplies for hospitals, clinics, and home care providers in Dubai and the UAE. Order securely through WhatsApp with fast dispatch.',
  },
  'medical-consumables': {
    title: 'Medical Consumables in Dubai',
    h1: 'Medical Consumables',
    description:
      'Order disposable medical consumables in Dubai, UAE—gloves, syringes, swabs, tapes, and sterile supplies from Global Cure RX Pharmacy with fast UAE delivery.',
    intro:
      'Complete range of everyday medical consumables for clinics, caregivers, and home use across Dubai and the UAE. Add items to your cart and confirm via WhatsApp in seconds.',
  },
  'wellness-essentials': {
    title: 'Wellness Essentials in Dubai',
    h1: 'Wellness Essentials',
    description:
      'Shop daily wellness essentials and healthcare necessities in Dubai, UAE from Global Cure RX Pharmacy with fast WhatsApp ordering and delivery.',
    intro:
      'Everyday wellness essentials selected for convenient home health and family care across Dubai and the UAE. Browse below and send your order directly via WhatsApp.',
  },
  'orthopedic-supports': {
    title: 'Orthopedic Supports & Braces Dubai',
    h1: 'Orthopedic Supports',
    description:
      'Buy orthopedic supports, braces, compression sleeves, and joint recovery aids in Dubai, UAE from Global Cure RX Pharmacy with fast delivery.',
    intro:
      'Find comfortable, supportive orthopedic braces, splints, and recovery aids for joints, back, knee, wrist, and posture care. Order online via WhatsApp with delivery across the UAE.',
  },
};

export function slugifyCategory(name = '') {
  return String(name)
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCategoryPath(name) {
  if (!name || name === 'All' || name === 'All Categories') {
    return '/';
  }
  return `/category/${slugifyCategory(name)}`;
}

export function findCategoryBySlug(categories, slug) {
  if (!slug || !Array.isArray(categories)) return null;
  const normalized = String(slug).toLowerCase();
  return categories.find((cat) => slugifyCategory(cat) === normalized) || null;
}

export function getCategorySeo(categoryName) {
  const slug = slugifyCategory(categoryName);
  const preset = CATEGORY_SEO[slug];
  if (preset) {
    return { ...preset, slug };
  }
  return {
    slug,
    title: `${categoryName} in Dubai`,
    h1: categoryName,
    description: `Shop genuine ${categoryName.toLowerCase()} in Dubai, UAE from Global Cure RX Pharmacy with fast WhatsApp ordering and delivery across all Emirates.`,
    intro: `Browse genuine ${categoryName.toLowerCase()} from Global Cure RX Pharmacy LLC in Dubai. Add your items to cart and place your order directly via WhatsApp.`,
  };
}

export function getBackendBaseUrl() {
  const raw = process.env.BACKEND_URL || 'http://127.0.0.1:5000';
  return raw.replace(/\/+$/, '');
}

export async function fetchCategoriesServer() {
  try {
    const res = await fetch(`${getBackendBaseUrl()}/api/categories`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch (err) {
    console.error('Failed to fetch categories on server:', err.message);
  }
  return FALLBACK_CATEGORIES;
}

export async function fetchProductsServer(categoryName) {
  try {
    const params = new URLSearchParams();
    if (categoryName && categoryName !== 'All') {
      params.set('category', categoryName);
    }
    const qs = params.toString();
    const url = `${getBackendBaseUrl()}/api/products${qs ? `?${qs}` : ''}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        return data;
      }
    }
  } catch (err) {
    console.error('Failed to fetch products on server:', err.message);
  }
  return [];
}
