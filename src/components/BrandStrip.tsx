import React, { useState } from 'react';
import { CAMERA_BRANDS, LENS_BRANDS, ACCESSORY_BRANDS, ALL_BRANDS } from '../data/showcaseData';

interface BrandStripProps {
  onSelectBrand?: (brand: string) => void;
}

export const BrandStrip: React.FC<BrandStripProps> = ({ onSelectBrand }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'camera' | 'lens' | 'accessory'>('all');

  const marqueeList = [...ALL_BRANDS, ...ALL_BRANDS];

  const getFilteredBrands = () => {
    switch (activeTab) {
      case 'camera':
        return CAMERA_BRANDS;
      case 'lens':
        return LENS_BRANDS;
      case 'accessory':
        return ACCESSORY_BRANDS;
      default:
        return ALL_BRANDS;
    }
  };

  return (
    <section id="brands" className="py-20 bg-[#090909] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 mb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Official Brand Portfolio
              </span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Featured Brands
            </h2>
            <p className="font-['Inter'] text-sm text-[#B8B8B8] mt-2">
              Authorized direct relationships with the world's premier camera, optics, audio, and studio manufacturers.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 bg-[#151515] p-1.5 rounded-xl border border-white/10 w-fit">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-['Inter'] font-semibold transition-all cursor-pointer ${
                activeTab === 'all' ? 'bg-[#D4AF37] text-[#090909]' : 'text-[#B8B8B8] hover:text-white'
              }`}
            >
              All Brands
            </button>
            <button
              onClick={() => setActiveTab('camera')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-['Inter'] font-semibold transition-all cursor-pointer ${
                activeTab === 'camera' ? 'bg-[#D4AF37] text-[#090909]' : 'text-[#B8B8B8] hover:text-white'
              }`}
            >
              Camera Brands
            </button>
            <button
              onClick={() => setActiveTab('lens')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-['Inter'] font-semibold transition-all cursor-pointer ${
                activeTab === 'lens' ? 'bg-[#D4AF37] text-[#090909]' : 'text-[#B8B8B8] hover:text-white'
              }`}
            >
              Lens Brands
            </button>
            <button
              onClick={() => setActiveTab('accessory')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-['Inter'] font-semibold transition-all cursor-pointer ${
                activeTab === 'accessory' ? 'bg-[#D4AF37] text-[#090909]' : 'text-[#B8B8B8] hover:text-white'
              }`}
            >
              Accessories
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Scrolling Logo Marquee Ticker */}
      <div className="relative w-full py-6 bg-[#151515] border-y border-white/[0.08]">
        {/* Fade Out Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#090909] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#090909] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-12 animate-scroll">
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              onClick={() => onSelectBrand && onSelectBrand(brand)}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#090909]/60 border border-white/[0.08] hover:border-[#D4AF37] transition-all duration-300 cursor-pointer group flex-shrink-0"
            >
              <span className="material-symbols-outlined text-white/30 group-hover:text-[#D4AF37] text-lg transition-colors">
                verified
              </span>
              <span className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold tracking-tight text-white/50 group-hover:text-white transition-colors">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid view of selected category brands */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {getFilteredBrands().map((brand) => (
            <div
              key={brand}
              onClick={() => onSelectBrand && onSelectBrand(brand)}
              className="bg-[#151515] p-5 rounded-xl border border-white/[0.08] hover:border-[#D4AF37]/50 hover:bg-[#1f1f1f] transition-all cursor-pointer text-center group"
            >
              <p className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-[#B8B8B8] group-hover:text-[#D4AF37] transition-colors">
                {brand}
              </p>
              <p className="text-[10px] text-[#B8B8B8]/60 uppercase tracking-widest mt-1">Official Authorized</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
