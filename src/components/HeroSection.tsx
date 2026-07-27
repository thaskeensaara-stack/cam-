import React from 'react';
import { Camera3DCanvas } from './Camera3DCanvas';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onShopByBrand: () => void;
  onGetQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onShopByBrand,
  onGetQuote,
}) => {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center pt-24 pb-16 px-4 sm:px-8 lg:px-16 overflow-hidden bg-[#090909]">
      {/* Background Subtle Gradient & Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.08)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Layout Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Premium Editorial Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center pt-6 lg:pt-0">
          
          {/* Tag & Location Pill */}
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#151515] border border-white/10 w-fit mb-6 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Gandhi Nagar, Bangalore • Delivering Across India
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-['Space_Grotesk'] text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white mb-4 leading-[1.08]">
            Professional Photography <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#B38B27] text-gold-glow">
              Starts Here
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="font-['Space_Grotesk'] text-lg sm:text-2xl font-medium text-[#D4AF37] mb-6 tracking-wide">
            India's Trusted Destination for Cameras, Lenses &amp; Professional Imaging Equipment
          </h2>

          {/* Detailed Paragraph Description */}
          <p className="font-['Inter'] text-sm sm:text-base text-[#B8B8B8] mb-8 leading-relaxed max-w-2xl font-normal">
            At MP Photo Guide, we bring together the world's leading photography and videography brands under one roof. Whether you're a professional photographer, filmmaker, content creator, or enthusiast, we provide genuine products, expert guidance, and exceptional service to help you capture every moment with confidence.
          </p>

          {/* Buttons Group */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreProducts}
              className="bg-[#D4AF37] text-[#090909] font-['Inter'] font-bold text-sm uppercase tracking-wider py-4 px-8 rounded-xl flex items-center justify-center gap-3 hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_30px_rgba(212,175,55,0.3)] cursor-pointer group"
            >
              <span>Explore Products</span>
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>

            <button
              onClick={onShopByBrand}
              className="bg-[#151515] border border-white/10 text-white font-['Inter'] font-semibold text-sm py-4 px-6 rounded-xl hover:border-[#D4AF37]/50 hover:bg-white/5 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[#D4AF37] text-lg">verified</span>
              <span>Shop by Brand</span>
            </button>

            <button
              onClick={onGetQuote}
              className="bg-[#151515] border border-[#D4AF37]/30 text-[#D4AF37] font-['Inter'] font-semibold text-sm py-4 px-6 rounded-xl hover:bg-[#D4AF37]/10 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">request_quote</span>
              <span>Get a Quote</span>
            </button>
          </div>

          {/* Location & Authenticity Highlights */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-6 text-xs text-[#B8B8B8]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-base">verified_user</span>
              <span>100% Genuine Brand Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-base">local_shipping</span>
              <span>Pan-India Secure Insured Logistics</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-base">storefront</span>
              <span>Gandhi Nagar Showroom Consultation</span>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive 3D Camera Showcase */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <Camera3DCanvas />
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-10" onClick={onExploreProducts}>
        <span className="font-['Inter'] text-[10px] uppercase tracking-widest text-[#B8B8B8]">Scroll To Explore</span>
        <span className="material-symbols-outlined text-[#D4AF37] text-lg animate-bounce">
          keyboard_arrow_down
        </span>
      </div>
    </section>
  );
};
