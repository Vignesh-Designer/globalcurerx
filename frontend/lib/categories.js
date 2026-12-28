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
    bottomHeading: 'Medicines',
    bottomText:
      'Over-the-counter medicines for common everyday complaints, plus prescription medicines dispensed against a valid prescription after a pharmacist’s check. Ask us if you are unsure which product suits you.',
  },
  'vitamins-supplements': {
    title: 'Vitamins & Supplements in Dubai',
    h1: 'Vitamins & Supplements',
    description:
      'Shop authentic vitamins, minerals, and daily health supplements in Dubai, UAE. Easy WhatsApp ordering and fast delivery from Global Cure RX Pharmacy.',
    intro:
      'Support everyday health and immunity with trusted vitamins and dietary supplements delivered across Dubai and all Emirates. Add products to your cart and order effortlessly on WhatsApp.',
    bottomHeading: 'Vitamins and supplements',
    bottomText:
      'Multivitamins and single-nutrient supplements from Centrum, 21st Century, Pregnacare, Wellwoman, Visionace, and Zenith. We can explain what a label claims and what it does not.',
  },
  'cosmetics-personal-care': {
    title: 'Cosmetics & Personal Care in Dubai',
    h1: 'Cosmetics & Personal Care',
    description:
      'Discover dermatologist-trusted skincare, cosmetics, and daily personal care essentials in Dubai, UAE with fast delivery from Global Cure RX Pharmacy.',
    intro:
      'Explore genuine skincare, hygiene, and personal care products sourced from authorized UAE distributors. Browse below and send your order directly on WhatsApp.',
    bottomHeading: 'Personal care and cosmetics',
    bottomText:
      'Skin care, hair care, oral care and hygiene products for the whole family.',
  },
  'medical-equipment': {
    title: 'Medical Equipment in Dubai',
    h1: 'Medical Equipment',
    description:
      'Buy certified home healthcare and clinical medical equipment in Dubai, UAE—including monitors, mobility aids, and diagnostic devices from Global Cure RX Pharmacy.',
    intro:
      'Quality medical equipment and diagnostic devices for clinics, home care, and rehabilitation across Dubai and the UAE. Place your order easily via WhatsApp with expert team support.',
    bottomHeading: 'Medical equipment',
    bottomText:
      'Home-use devices such as blood pressure monitors, nebulizers, thermometers, pulse oximeters, wheelchairs, walkers, and crutches for patients, carers and families.',
  },
  'surgical-products': {
    title: 'Surgical Products & Instruments Dubai',
    h1: 'Surgical Products',
    description:
      'Shop sterile surgical products, dressings, and clinical instruments in Dubai, UAE. Fast WhatsApp ordering and reliable delivery from Global Cure RX Pharmacy.',
    intro:
      'Trusted surgical products and clinical supplies for hospitals, clinics, and home care providers in Dubai and the UAE. Order securely through WhatsApp with fast dispatch.',
    bottomHeading: 'Surgical products',
    bottomText:
      'Basic surgical and diagnostic items for clinics and small practices, including dissecting kits, operating and bandage scissors, artery and dressing forceps, needle holders, nasal speculums, and biopsy punches.',
  },
  'medical-consumables': {
    title: 'Medical Consumables in Dubai',
    h1: 'Medical Consumables',
    description:
      'Order disposable medical consumables in Dubai, UAE—gloves, syringes, swabs, tapes, and sterile supplies from Global Cure RX Pharmacy with fast UAE delivery.',
    intro:
      'Complete range of everyday medical consumables for clinics, caregivers, and home use across Dubai and the UAE. Add items to your cart and confirm via WhatsApp in seconds.',
    bottomHeading: 'Medical consumables',
    bottomText:
      'Day-to-day supplies for clinics, salons, care homes and households, such as gloves, syringes, dressings, gauze, bandages, tapes, swabs, and masks. Ask about bulk quantities.',
  },
  'wellness-essentials': {
    title: 'Wellness Essentials in Dubai',
    h1: 'Wellness Essentials',
    description:
      'Shop daily wellness essentials and healthcare necessities in Dubai, UAE from Global Cure RX Pharmacy with fast WhatsApp ordering and delivery.',
    intro:
      'Everyday wellness essentials selected for convenient home health and family care across Dubai and the UAE. Browse below and send your order directly via WhatsApp.',
    bottomHeading: 'Wellness essentials',
    bottomText:
      'Hydration, sun care, first-aid basics and other items people reach for in Dubai’s climate.',
  },
  'orthopedic-supports': {
    title: 'Orthopedic Supports & Braces Dubai',
    h1: 'Orthopedic Supports',
    description:
      'Buy orthopedic supports, braces, compression sleeves, and joint recovery aids in Dubai, UAE from Global Cure RX Pharmacy with fast delivery.',
    intro:
      'Find comfortable, supportive orthopedic braces, splints, and recovery aids for joints, back, knee, wrist, and posture care. Order online via WhatsApp with delivery across the UAE.',
    bottomHeading: 'Orthopaedic supports',
    bottomText:
      'Braces, supports and recovery aids—including knee braces, ankle splints, arm slings, cervical collars, rib belts, cast shoes, and compression stockings—for recovery and everyday comfort.',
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
    bottomHeading: categoryName,
    bottomText: `Explore our range of ${categoryName.toLowerCase()} sourced from licensed suppliers in the UAE. Ask our pharmacy team on WhatsApp if you have any questions before ordering.`,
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
