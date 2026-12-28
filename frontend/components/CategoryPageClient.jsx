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
