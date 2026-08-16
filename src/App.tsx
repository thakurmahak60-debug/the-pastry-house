/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandStatement } from './components/BrandStatement';
import { FeaturedCategories } from './components/FeaturedCategories';
import { KoreanCakeCollection } from './components/KoreanCakeCollection';
import { SignatureMenu } from './components/SignatureMenu';
import { CustomCakeSection } from './components/CustomCakeSection';
import { InteractiveCakeBuilder } from './components/InteractiveCakeBuilder';
import { CakeFlavours } from './components/CakeFlavours';
import { OurStory } from './components/OurStory';
import { WhyUs } from './components/WhyUs';
import { BakeryExperience } from './components/BakeryExperience';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InstagramSection } from './components/InstagramSection';
import { LocationMap } from './components/LocationMap';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OrderModal } from './components/OrderModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AmbientMusicPlayer } from './components/AmbientMusicPlayer';
import { Check, X } from 'lucide-react';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [orderModalInitialType, setOrderModalInitialType] = useState<string>('Korean Minimalist');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOpenOrderModal = (type: string = 'Korean Minimalist') => {
    setOrderModalInitialType(type);
    setIsOrderModalOpen(true);
  };

  const handleExploreMenu = () => {
    const menuSection = document.getElementById('cakes');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (tag: string) => {
    if (tag === 'custom') {
      const customSection = document.getElementById('custom-cake');
      if (customSection) {
        customSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const gallerySection = document.getElementById('korean-gallery');
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOrderSubmitted = (summary: string) => {
    setToastMessage(`Request Confirmed: ${summary}`);
    setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1C110D] font-sans relative selection:bg-[#600E16] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-[#1C110D] text-[#FDFCF8] px-6 py-4 rounded-xl shadow-2xl border border-[#600E16] flex items-center space-x-4 max-w-md animate-fade-in">
          <div className="w-8 h-8 rounded-full bg-[#600E16] flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 text-xs font-medium">
            {toastMessage}
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 hover:text-[#F9E8B2] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <Header onOrderClick={() => handleOpenOrderModal('Korean Minimalist')} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onExploreMenu={handleExploreMenu}
          onCreateCake={() => handleOpenOrderModal('Custom Request')}
        />

        {/* 2. Brand Statement */}
        <BrandStatement />

        {/* 3. Featured Categories ("Made for Your Sweetest Moments") */}
        <FeaturedCategories onSelectCategory={handleSelectCategory} />

        {/* 4. Korean-Style Cake Gallery ("Korean-Inspired Cakes") */}
        <KoreanCakeCollection
          onSelectCake={(cake) => setSelectedProduct(cake)}
          onCreateCustomCake={() => handleOpenOrderModal('Custom Request')}
        />

        {/* 5. Signature Collection ("Our Signature Collection") */}
        <SignatureMenu
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onOrderProduct={(prod) => {
            setSelectedProduct(prod);
          }}
        />

        {/* 6. Custom Cake Section ("Your Idea. Our Cake.") */}
        <CustomCakeSection onOpenCustomInquiry={() => handleOpenOrderModal('Bespoke Custom Cake')} />

        {/* 7. Interactive Studio: Custom Cake Builder */}
        <InteractiveCakeBuilder onCompleteOrder={handleOrderSubmitted} />

        {/* 8. Cake Flavours Section ("Our Signature Cake Flavours") */}
        <CakeFlavours />

        {/* 9. Our Brand Story ("Made With Love, Baked With Passion.") */}
        <OurStory />

        {/* 10. Why Choose Us (Freshly Baked, Handcrafted, Premium, Made to Order) */}
        <WhyUs />

        {/* 11. Boutique Bakery Interior Experience */}
        <BakeryExperience />

        {/* 12. Customer Reviews ("Sweet Words From Our Customers") */}
        <TestimonialsSection />

        {/* 13. Instagram Section ("Follow Our Sweet Journey") */}
        <InstagramSection />

        {/* 14. Location & Map */}
        <LocationMap />

        {/* 15. Contact & Enquiry Form */}
        <ContactFormSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Ambient Instrumental Music Player */}
      <AmbientMusicPlayer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Order / Inquiry Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        initialCakeType={orderModalInitialType}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestSubmit={(summary) => {
          handleOrderSubmitted(summary);
          setSelectedProduct(null);
        }}
      />
    </div>
  );
}
