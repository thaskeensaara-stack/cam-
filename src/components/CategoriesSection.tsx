import React, { useState } from 'react';
import { CATEGORIES_CATALOG } from '../data/showcaseData';
import { MainCategoryGroup } from '../types';

interface CategoriesSectionProps {
  onInquireCategory: (categoryTitle: string) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onInquireCategory,
}) => {
  const [activeGroup, setActiveGroup] = useState<MainCategoryGroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const groups: { id: MainCategoryGroup | 'all'; label: string; icon: string }[] = [
    { id: 'all', label: 'All Collections', icon: 'grid_view' },
    { id: 'cameras', label: 'Camera Systems', icon: 'photo_camera' },
    { id: 'lenses', label: 'Lenses & Optics', icon: 'center_focus_strong' },
    { id: 'lighting', label: 'Lighting & Studio', icon: 'light_mode' },
    { id: 'audio', label: 'Professional Audio', icon: 'mic' },
    { id: 'drones', label: 'Aerial & Drones', icon: 'flight_takeoff' },
    { id: 'accessories', label: 'Bags & Accessories', icon: 'cases' },
    { id: 'studio', label: 'Studio Backdrops & Rigs', icon: 'crop_original' },
  ];

  const filteredCategories = CATEGORIES_CATALOG.filter((cat) => {
    const matchesGroup = activeGroup === 'all' || cat.group === activeGroup;
    const matchesSearch =
      cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (cat.featuredBrand && cat.featuredBrand.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesGroup && matchesSearch;
  });

  return (
    <section id="categories" className="py-24 px-4 sm:px-8 lg:px-16 bg-[#090909] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Equipment Portfolio
              </span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Product Categories
            </h2>
            <p className="font-['Inter'] text-sm text-[#B8B8B8] mt-2 max-w-xl">
              Editorial catalog of genuine imaging systems, optics, high-CRI lighting, audio rigs, and studio accessories.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search category or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3 pl-11 text-xs text-white placeholder-[#B8B8B8] focus:outline-none focus:border-[#D4AF37] transition-all"
            />
            <span className="material-symbols-outlined text-[#B8B8B8] text-lg absolute left-3.5 top-3">
              search
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-[#B8B8B8] hover:text-white"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Group Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {groups.map((grp) => (
            <button
              key={grp.id}
              onClick={() => setActiveGroup(grp.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-['Inter'] text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                activeGroup === grp.id
                  ? 'bg-[#D4AF37] text-[#090909] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                  : 'bg-[#151515] text-[#B8B8B8] border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-base">{grp.icon}</span>
              <span>{grp.label}</span>
            </button>
          ))}
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="group bg-[#151515] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              {/* Image & Overlay */}
              <div className="relative h-48 overflow-hidden bg-[#090909]">
                <img
                  src={cat.imageUrl}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent opacity-90" />
                
                {cat.featuredBrand && (
                  <span className="absolute top-3 left-3 bg-[#090909]/80 backdrop-blur-md text-[#D4AF37] text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border border-[#D4AF37]/30">
                    {cat.featuredBrand}
                  </span>
                )}
              </div>

              {/* Text Info & CTA */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-1.5">
                    {cat.title}
                  </h3>
                  <p className="font-['Inter'] text-xs text-[#B8B8B8] line-clamp-2 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
                  <span className="text-[11px] text-[#B8B8B8] font-['Inter']">Official Brand Advisory</span>
                  <button
                    onClick={() => onInquireCategory(cat.title)}
                    className="text-[#D4AF37] font-['Inter'] text-xs font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>Inquire</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="bg-[#151515] p-12 rounded-2xl text-center border border-white/10 my-8">
            <span className="material-symbols-outlined text-4xl text-[#D4AF37] mb-2">search_off</span>
            <p className="font-['Space_Grotesk'] text-white text-lg font-bold">No categories match your search</p>
            <p className="font-['Inter'] text-xs text-[#B8B8B8] mt-1">Try resetting the search query or group filter.</p>
            <button
              onClick={() => { setActiveGroup('all'); setSearchQuery(''); }}
              className="mt-4 bg-[#D4AF37] text-[#090909] font-bold text-xs px-4 py-2 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
