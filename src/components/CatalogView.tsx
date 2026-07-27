import React, { useState, useMemo } from 'react';
import { SHOWCASE_PRODUCTS } from '../data/showcaseData';
import { ShowcaseItem, MainCategoryGroup } from '../types';

interface CatalogViewProps {
  onInquireItem: (item: ShowcaseItem) => void;
  onDirectWhatsApp: (item: ShowcaseItem) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  onInquireItem,
  onDirectWhatsApp,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<MainCategoryGroup | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const groups: { id: MainCategoryGroup | 'all'; label: string }[] = [
    { id: 'all', label: 'All Flagships' },
    { id: 'cameras', label: 'Camera Systems' },
    { id: 'lenses', label: 'Optics & Lenses' },
  ];

  const brands = ['all', 'Leica', 'ARRI', 'Sony', 'Canon', 'Nikon', 'Fujifilm'];

  const filteredItems = useMemo(() => {
    return SHOWCASE_PRODUCTS.filter((item) => {
      const matchGroup = selectedGroup === 'all' || item.categoryGroup === selectedGroup;
      const matchBrand = selectedBrand === 'all' || item.brand === selectedBrand;
      const matchSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchGroup && matchBrand && matchSearch;
    });
  }, [selectedGroup, selectedBrand, searchQuery]);

  return (
    <section id="catalog" className="py-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto bg-[#090909]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Optical Masterpieces
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Flagship Showcase
          </h2>
          <p className="font-['Inter'] text-sm text-[#B8B8B8] mt-2">
            Precision camera bodies, large format cinema systems, and masterwork glass available for advisory and order.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#151515] p-5 rounded-2xl border border-white/[0.08] space-y-4 mb-10 shadow-xl">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {groups.map((grp) => (
              <button
                key={grp.id}
                onClick={() => setSelectedGroup(grp.id)}
                className={`px-4 py-2 rounded-xl text-xs font-['Inter'] font-semibold transition-all cursor-pointer ${
                  selectedGroup === grp.id
                    ? 'bg-[#D4AF37] text-[#090909]'
                    : 'bg-[#090909] text-[#B8B8B8] hover:text-white border border-white/10'
                }`}
              >
                {grp.label}
              </button>
            ))}
          </div>

          {/* Brand Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <span className="text-xs text-[#D4AF37] font-semibold uppercase tracking-wider shrink-0 pr-1">
              Brand:
            </span>
            {brands.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                className={`px-3 py-1.5 rounded-lg text-xs font-['Inter'] font-medium transition-all shrink-0 cursor-pointer ${
                  selectedBrand === b
                    ? 'bg-white text-black font-bold'
                    : 'bg-[#090909] text-[#B8B8B8] hover:text-white border border-white/10'
                }`}
              >
                {b === 'all' ? 'All Brands' : b}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#151515] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col md:flex-row justify-between group shadow-xl"
          >
            {/* Image */}
            <div className="relative w-full md:w-5/12 h-64 md:h-auto overflow-hidden bg-[#090909]">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent opacity-80" />

              <span className="absolute top-4 left-4 bg-[#D4AF37] text-[#090909] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider shadow-md">
                {item.badge || item.brand}
              </span>
            </div>

            {/* Details */}
            <div className="p-6 w-full md:w-7/12 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-['Inter'] text-[#D4AF37] font-bold uppercase tracking-widest block mb-1">
                  {item.tagline}
                </span>

                <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-2">
                  {item.name}
                </h3>

                <p className="font-['Inter'] text-xs text-[#B8B8B8] leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Specs List */}
                <div className="bg-[#090909] p-3 rounded-xl border border-white/10 space-y-1 mb-4 text-[11px] font-['Inter']">
                  {Object.entries(item.specs).slice(0, 3).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-[#B8B8B8]">
                      <span className="text-zinc-500 font-medium">{key}:</span>
                      <span className="text-white font-semibold text-right">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-white/[0.08] flex items-center gap-3">
                <button
                  onClick={() => onInquireItem(item)}
                  className="flex-1 bg-[#D4AF37] hover:brightness-110 text-[#090909] font-['Inter'] text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md uppercase tracking-wider"
                >
                  <span className="material-symbols-outlined text-base">assignment</span>
                  <span>Inquire Equipment</span>
                </button>

                <button
                  onClick={() => onDirectWhatsApp(item)}
                  className="bg-[#25D366] text-black font-['Inter'] text-xs font-bold p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                  title="Direct WhatsApp Advisory"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
