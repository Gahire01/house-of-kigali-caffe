import React, { useState, useEffect } from 'react';
import { BusinessInfo, MenuItem, OrderItem, MenuCategoryType } from './types';
import {
  VERIFIED_BUSINESS_INFO,
  INITIAL_MENU_ITEMS,
} from './data/coffeeHouseData';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandIntro } from './components/BrandIntro';
import { CravingCategories } from './components/CravingCategories';
import { SignatureCoffee } from './components/SignatureCoffee';
import { CakeFeature } from './components/CakeFeature';
import { CafeAtmosphere } from './components/CafeAtmosphere';
import { HorizontalStory } from './components/HorizontalStory';
import { MenuSection } from './components/MenuSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { TakeawayDelivery } from './components/TakeawayDelivery';
import { LocationHours } from './components/LocationHours';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';
import { CustomizerDrawer } from './components/CustomizerDrawer';
import { NotFoundView } from './components/NotFoundView';

export default function App() {
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>(() => {
    try {
      const saved = localStorage.getItem('hoc_business_info');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return VERIFIED_BUSINESS_INFO;
  });

  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryType>('all');
  const [orderItems, setOrderItems] = useState<OrderItem[]>(() => {
    try {
      const saved = localStorage.getItem('hoc_order_items');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCMSOpen, setIsCMSOpen] = useState(false);
  const [is404, setIs404] = useState(false);

  // Sync order items with local storage
  useEffect(() => {
    try {
      localStorage.setItem('hoc_order_items', JSON.stringify(orderItems));
    } catch {
      // ignore
    }
  }, [orderItems]);

  const handleUpdateBusinessInfo = (updated: BusinessInfo) => {
    setBusinessInfo(updated);
    try {
      localStorage.setItem('hoc_business_info', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetDefaults = () => {
    setBusinessInfo(VERIFIED_BUSINESS_INFO);
    try {
      localStorage.removeItem('hoc_business_info');
    } catch {
      // ignore
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    setOrderItems((prev) => {
      const existing = prev.find((oi) => oi.item.id === item.id);
      if (existing) {
        return prev.map((oi) =>
          oi.item.id === item.id ? { ...oi, quantity: oi.quantity + 1 } : oi
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setOrderItems((prev) => {
      return prev
        .map((oi) => {
          if (oi.item.id === id) {
            const newQty = oi.quantity + delta;
            return newQty > 0 ? { ...oi, quantity: newQty } : null;
          }
          return oi;
        })
        .filter(Boolean) as OrderItem[];
    });
  };

  const handleRemoveItem = (id: string) => {
    setOrderItems((prev) => prev.filter((oi) => oi.item.id !== id));
  };

  const handleClearOrder = () => {
    setOrderItems([]);
  };

  const totalCartCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartItemIds = orderItems.map((oi) => oi.item.id);

  if (is404) {
    return <NotFoundView onBackHome={() => setIs404(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#261B14] font-sans antialiased selection:bg-[#8D5B38] selection:text-white flex flex-col">
      {/* Navigation Header */}
      <Navbar
        businessInfo={businessInfo}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCMS={() => setIsCMSOpen(true)}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Cinematic Hero & Quick Actions */}
        <HeroSection
          businessInfo={businessInfo}
          onOpenOrderModal={() => setIsCartOpen(true)}
        />

        {/* 2. Your Kigali Coffee Stop */}
        <BrandIntro />

        {/* 3. Something for Every Craving */}
        <CravingCategories onSelectCategory={setSelectedCategory} />

        {/* 4. Take a Moment. Have a Coffee. */}
        <SignatureCoffee onOpenOrderModal={() => setIsCartOpen(true)} />

        {/* 5. Made for Every Celebration (Cake Feature) */}
        <CakeFeature businessInfo={businessInfo} />

        {/* 6. A Place to Pause (Atmosphere) */}
        <CafeAtmosphere />

        {/* 7. From Coffee to Cake (Horizontal Journey) */}
        <HorizontalStory />

        {/* 8. Full Menu Selection */}
        <MenuSection
          menuItems={menuItems}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
          cartItemIds={cartItemIds}
          onOpenOrderModal={() => setIsCartOpen(true)}
        />

        {/* 9. Loved by Kigali (Reviews & Social Proof) */}
        <ReviewsSection businessInfo={businessInfo} />

        {/* 10. Photo Gallery */}
        <GallerySection />

        {/* 11. Can't Stay? Take It With You. (Services & Delivery) */}
        <TakeawayDelivery
          businessInfo={businessInfo}
          onOpenOrderModal={() => setIsCartOpen(true)}
        />

        {/* 12. Find Us in the Heart of Kigali (Location & Hours) */}
        <LocationHours
          businessInfo={businessInfo}
          onOpenCMS={() => setIsCMSOpen(true)}
        />

        {/* 13. More Than Coffee (About Brand) */}
        <AboutSection />

        {/* 14. Contact Form & WhatsApp */}
        <ContactSection businessInfo={businessInfo} />
      </main>

      {/* Footer */}
      <Footer businessInfo={businessInfo} />

      {/* Mobile Sticky Action Bar */}
      <MobileActionBar
        businessInfo={businessInfo}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* WhatsApp Order Sheet Modal */}
      <WhatsAppOrderModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        orderItems={orderItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearOrder={handleClearOrder}
        businessInfo={businessInfo}
      />

      {/* Staff Management / Hours Customizer Modal */}
      <CustomizerDrawer
        isOpen={isCMSOpen}
        onClose={() => setIsCMSOpen(false)}
        businessInfo={businessInfo}
        onUpdateBusinessInfo={handleUpdateBusinessInfo}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
