import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BrandStrip } from './components/BrandStrip';
import { AboutSection } from './components/AboutSection';
import { CategoriesSection } from './components/CategoriesSection';
import { CatalogView } from './components/CatalogView';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ServicesSection } from './components/ServicesSection';
import { TrustedByCreators } from './components/TrustedByCreators';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InquiryDrawer } from './components/InquiryDrawer';
import { GetQuoteModal } from './components/GetQuoteModal';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ShowcaseItem } from './types';

export default function App() {
  const [inquiryItems, setInquiryItems] = useState<ShowcaseItem[]>([]);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isGetQuoteOpen, setIsGetQuoteOpen] = useState(false);
  const [quotePrefilledCategory, setQuotePrefilledCategory] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireItem = (item: ShowcaseItem) => {
    setInquiryItems((prev) => {
      if (prev.some((i) => i.id === item.id)) {
        return prev;
      }
      return [...prev, item];
    });
    showToast(`Added "${item.name}" to your Inquiry List`);
  };

  const handleRemoveInquiryItem = (id: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDirectWhatsApp = (item: ShowcaseItem) => {
    const text = encodeURIComponent(
      `Hello MP Photo Guide Bangalore! 👋 I am interested in inquiring about the ${item.name} (${item.brand}). Please provide availability and official quotation details.`
    );
    window.open(`https://wa.me/919880012345?text=${text}`, '_blank');
  };

  const handleCategoryInquire = (catTitle: string) => {
    setQuotePrefilledCategory(catTitle);
    setIsGetQuoteOpen(true);
  };

  const handleServiceRequest = (serviceTitle: string) => {
    setQuotePrefilledCategory(serviceTitle);
    setIsGetQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white relative selection:bg-[#D4AF37] selection:text-[#090909] font-['Inter']">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-[100] bg-[#D4AF37] text-[#090909] font-bold text-xs py-3 px-5 rounded-xl shadow-2xl border border-amber-300 flex items-center gap-2 animate-fade-in">
          <span className="material-symbols-outlined text-lg">verified</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Luxury Glass Header */}
      <Header
        inquiryCount={inquiryItems.length}
        onOpenInquiryList={() => setIsInquiryOpen(true)}
        onNavigateSection={handleNavigateSection}
        onOpenGetQuote={() => {
          setQuotePrefilledCategory('');
          setIsGetQuoteOpen(true);
        }}
      />

      {/* Main Brand Showcase Sections */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection
          onExploreProducts={() => handleNavigateSection('categories')}
          onShopByBrand={() => handleNavigateSection('brands')}
          onGetQuote={() => {
            setQuotePrefilledCategory('');
            setIsGetQuoteOpen(true);
          }}
        />

        {/* 2. Featured Brands Infinite Marquee */}
        <BrandStrip
          onSelectBrand={() => handleNavigateSection('catalog')}
        />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4. Product Categories */}
        <CategoriesSection
          onInquireCategory={handleCategoryInquire}
        />

        {/* 5. Flagship Showcase Catalog */}
        <CatalogView
          onInquireItem={handleInquireItem}
          onDirectWhatsApp={handleDirectWhatsApp}
        />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />

        {/* 7. Services */}
        <ServicesSection
          onRequestService={handleServiceRequest}
        />

        {/* 8. Trusted By Creators */}
        <TrustedByCreators />

        {/* 9. Contact Section */}
        <ContactSection
          onOpenWhatsApp={() => {
            const text = encodeURIComponent("Hello MP Photo Guide! I would like to speak with a senior camera and optics specialist in Gandhi Nagar, Bangalore.");
            window.open(`https://wa.me/919880012345?text=${text}`, '_blank');
          }}
          onRequestQuote={() => {
            setQuotePrefilledCategory('');
            setIsGetQuoteOpen(true);
          }}
        />
      </main>

      {/* 10. Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenGetQuote={() => {
          setQuotePrefilledCategory('');
          setIsGetQuoteOpen(true);
        }}
      />

      {/* Floating Action Button */}
      <FloatingWhatsAppButton />

      {/* Modals & Drawers */}
      <InquiryDrawer
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        items={inquiryItems}
        onRemoveItem={handleRemoveInquiryItem}
        onClearList={() => setInquiryItems([])}
      />

      <GetQuoteModal
        isOpen={isGetQuoteOpen}
        onClose={() => setIsGetQuoteOpen(false)}
        prefilledCategory={quotePrefilledCategory}
      />

    </div>
  );
}
