import React, { useState } from 'react';

interface HeaderProps {
  inquiryCount: number;
  onOpenInquiryList: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenGetQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  inquiryCount,
  onOpenInquiryList,
  onNavigateSection,
  onOpenGetQuote,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#090909]/90 backdrop-blur-xl border-b border-white/[0.08] flex justify-between items-center px-4 sm:px-8 h-20 transition-all">
        {/* Brand Logo & Mobile Trigger */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#D4AF37] cursor-pointer hover:opacity-80 transition-opacity p-2 rounded-lg focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
          
          <div 
            onClick={() => handleNavClick('hero')}
            className="cursor-pointer flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-full bg-[#151515] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:border-[#D4AF37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all">
              <span className="material-symbols-outlined text-xl">
                camera_enhance
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#D4AF37] transition-colors">
                MP PHOTO GUIDE
              </span>
              <span className="text-[10px] tracking-widest text-[#B8B8B8] uppercase -mt-1 font-['Inter']">
                Gandhi Nagar, Bangalore
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Luxury Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-wider uppercase text-[#B8B8B8]">
          <button onClick={() => handleNavClick('hero')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Hero
          </button>
          <button onClick={() => handleNavClick('about')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            About Us
          </button>
          <button onClick={() => handleNavClick('categories')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Categories
          </button>
          <button onClick={() => handleNavClick('brands')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Featured Brands
          </button>
          <button onClick={() => handleNavClick('why-us')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Why Choose Us
          </button>
          <button onClick={() => handleNavClick('services')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Services
          </button>
          <button onClick={() => handleNavClick('trusted')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Trusted By Creators
          </button>
          <button onClick={() => handleNavClick('contact')} className="hover:text-[#D4AF37] transition-colors cursor-pointer py-1">
            Contact
          </button>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenInquiryList}
            className="relative border border-white/10 bg-[#151515] text-white p-2.5 rounded-lg hover:border-[#D4AF37]/50 transition-all cursor-pointer flex items-center gap-2"
            title="Inquiry Specification List"
          >
            <span className="material-symbols-outlined text-lg text-[#D4AF37]">assignment</span>
            <span className="hidden sm:inline font-['Inter'] text-xs font-medium text-white">Inquiry List</span>
            {inquiryCount > 0 && (
              <span className="bg-[#D4AF37] text-[#090909] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {inquiryCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenGetQuote}
            className="bg-[#D4AF37] text-[#090909] font-['Inter'] text-xs uppercase font-bold tracking-wider py-2.5 px-4 rounded-lg hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(212,175,55,0.25)] flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">request_quote</span>
            <span>Get a Quote</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#090909]/95 backdrop-blur-2xl pt-24 px-6 flex flex-col justify-between pb-10 animate-fade-in lg:hidden border-b border-white/10">
          <div className="space-y-6">
            <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold border-b border-white/10 pb-2">
              Showroom Navigation
            </p>
            <div className="flex flex-col gap-4 text-lg font-['Space_Grotesk'] text-white">
              <button
                onClick={() => handleNavClick('hero')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">home</span>
                Hero Showcase
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">verified</span>
                About MP Photo Guide
              </button>
              <button
                onClick={() => handleNavClick('categories')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">grid_view</span>
                Product Categories
              </button>
              <button
                onClick={() => handleNavClick('brands')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">stars</span>
                Featured Brands
              </button>
              <button
                onClick={() => handleNavClick('why-us')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">shield_with_heart</span>
                Why Choose Us
              </button>
              <button
                onClick={() => handleNavClick('services')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">handyman</span>
                Services & Advisory
              </button>
              <button
                onClick={() => handleNavClick('trusted')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">groups</span>
                Trusted By Creators
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="text-left hover:text-[#D4AF37] flex items-center gap-3 py-1"
              >
                <span className="material-symbols-outlined text-[#D4AF37]">location_on</span>
                Contact & Showroom
              </button>
            </div>
          </div>

          <div className="bg-[#151515] p-4 rounded-xl border border-white/10 space-y-2 text-xs text-[#B8B8B8]">
            <div className="flex items-center gap-2 text-[#D4AF37] font-semibold">
              <span className="material-symbols-outlined text-base">storefront</span>
              Flagship Showroom
            </div>
            <p className="text-white">Gandhi Nagar, Bangalore | Delivering Across India</p>
            <p className="text-[#D4AF37] font-medium">+91 98800 12345 • www.mpphotoguide.com</p>
          </div>
        </div>
      )}
    </>
  );
};
