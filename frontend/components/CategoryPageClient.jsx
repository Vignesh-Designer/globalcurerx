'use client';

import React, { useState } from 'react';
import Header from './Header';
import ExploreSection from './ExploreSection';
import Footer from './Footer';
import ProductModal from './ProductModal';
import CartDrawer from './CartDrawer';
import MobileBottomBar from './MobileBottomBar';

export default function CategoryPageClient({
  categoryName,
  categories,
  products,
  headingText,
  introText,
  bottomHeading,
  bottomText,
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="min-h-screen flex flex-col justify-between relative bg-white">
      <Header />

      <main className="flex-1 space-y-4 pb-16 md:pb-0">
        <ExploreSection
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          initialCategory={categoryName}
          initialCategories={categories}
          initialProducts={products}
          headingText={headingText}
          introText={introText}
          breadcrumbLabel={categoryName}
        />

        {/* Category Information Block below Product Listing */}
        {bottomHeading && bottomText && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-6 sm:p-8 space-y-2.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#002b5c] tracking-tight">
                {bottomHeading}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
                {bottomText}
              </p>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <CartDrawer />

      <MobileBottomBar />
    </div>
  );
}
