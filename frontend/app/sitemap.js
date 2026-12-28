import {
  SITE_URL,
  fetchCategoriesServer,
  fetchProductsServer,
  slugifyCategory,
} from '../lib/categories';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const now = new Date();
  const entries = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  const [categories, allProducts] = await Promise.all([
    fetchCategoriesServer(),
    fetchProductsServer('All'),
  ]);

  const activeCategorySet = new Set(
    allProducts
      .map((p) => (p.category || '').trim().toLowerCase())
      .filter(Boolean)
  );

  for (const cat of categories) {
    // Only include categories that currently have at least 1 product
    if (allProducts.length > 0 && !activeCategorySet.has(cat.trim().toLowerCase())) {
      continue;
    }
    const slug = slugifyCategory(cat);
    if (!slug) continue;
    entries.push({
      url: `${SITE_URL}/category/${slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    });
  }

  return entries;
}
