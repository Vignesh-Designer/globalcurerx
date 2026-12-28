import React from 'react';
import { notFound } from 'next/navigation';
import CategoryPageClient from '../../../components/CategoryPageClient';
import {
  SITE_URL,
  fetchCategoriesServer,
  fetchProductsServer,
  findCategoryBySlug,
  getCategorySeo,
} from '../../../lib/categories';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const categories = await fetchCategoriesServer();
  const categoryName = findCategoryBySlug(categories, params.slug);

  if (!categoryName) {
    return {
      title: 'Category Not Found',
      robots: { index: false, follow: false },
    };
  }

  const products = await fetchProductsServer(categoryName);
  const seo = getCategorySeo(categoryName);
  const canonicalUrl = `${SITE_URL}/category/${seo.slug}`;
  const shouldIndex = products.length > 0;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${seo.title} | Global Cure RX Pharmacy`,
      description: seo.description,
      url: canonicalUrl,
      siteName: 'Global Cure RX Pharmacy',
      locale: 'en_AE',
      type: 'website',
      images: [
        {
          url: '/banners/banner1_desktop.png',
          width: 1200,
          height: 630,
          alt: `${categoryName} - Global Cure RX Pharmacy LLC`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.title} | Global Cure RX Pharmacy`,
      description: seo.description,
      images: ['/banners/banner1_desktop.png'],
    },
    robots: {
      index: shouldIndex,
      follow: true,
      googleBot: {
        index: shouldIndex,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function CategoryPage({ params }) {
  const categories = await fetchCategoriesServer();
  const categoryName = findCategoryBySlug(categories, params.slug);

  if (!categoryName) {
    notFound();
  }

  const products = await fetchProductsServer(categoryName);
  const seo = getCategorySeo(categoryName);
  const canonicalUrl = `${SITE_URL}/category/${seo.slug}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryName,
        item: canonicalUrl,
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${categoryName} - Global Cure RX Pharmacy LLC`,
    description: seo.description,
    url: canonicalUrl,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <CategoryPageClient
        categoryName={categoryName}
        categories={categories}
        products={products}
        headingText={seo.h1}
        introText={seo.intro}
        bottomHeading={seo.bottomHeading}
        bottomText={seo.bottomText}
      />
    </>
  );
}
