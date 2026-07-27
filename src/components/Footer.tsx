import React from 'react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenGetQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenGetQuote }) => {
  return (
    <footer className="bg-[#090909] text-white border-t border-white/[0.08] pt-16 pb-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/[0.08]">
        
        {/* Brand Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#151515] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
              <span className="material-symbols-outlined text-lg">camera_enhance</span>
            </div>
            <span className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-white uppercase">
              MP PHOTO GUIDE
            </span>
          </div>

          <p className="font-['Space_Grotesk'] text-xs font-semibold text-[#D4AF37]">
            Deals in All Types of Cameras &amp; Photographic Goods
          </p>

          <p className="font-['Inter'] text-xs text-[#B8B8B8] leading-relaxed max-w-sm">
            India's premier brand showcase and advisory destination for professional cameras, lenses, cinematic video rigs, studio lighting, and pro audio equipment.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#151515] border border-white/10 flex items-center justify-center text-[#B8B8B8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
              <span className="font-['Inter'] text-xs font-bold">IG</span>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#151515] border border-white/10 flex items-center justify-center text-[#B8B8B8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
              <span className="font-['Inter'] text-xs font-bold">YT</span>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#151515] border border-white/10 flex items-center justify-center text-[#B8B8B8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
              <span className="font-['Inter'] text-xs font-bold">FB</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#151515] border border-white/10 flex items-center justify-center text-[#B8B8B8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
              <span className="font-['Inter'] text-xs font-bold">LN</span>
            </a>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div className="lg:col-span-3 space-y-3">
          <p className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
            Quick Navigation
          </p>
          <ul className="space-y-2 font-['Inter'] text-xs text-[#B8B8B8]">
            <li>
              <button onClick={() => onNavigateSection('hero')} className="hover:text-white transition-colors cursor-pointer">
                Hero Showcase
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateSection('about')} className="hover:text-white transition-colors cursor-pointer">
                About MP Photo Guide
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateSection('categories')} className="hover:text-white transition-colors cursor-pointer">
                Product Categories
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateSection('brands')} className="hover:text-white transition-colors cursor-pointer">
                Featured Brands
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateSection('why-us')} className="hover:text-white transition-colors cursor-pointer">
                Why Choose Us
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateSection('services')} className="hover:text-white transition-colors cursor-pointer">
                Our Services
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateSection('contact')} className="hover:text-white transition-colors cursor-pointer">
                Contact &amp; Location
              </button>
            </li>
          </ul>
        </div>

        {/* Business Details */}
        <div className="lg:col-span-4 space-y-3">
          <p className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
            Business Details
          </p>
          <div className="space-y-2 font-['Inter'] text-xs text-[#B8B8B8]">
            <p className="text-white font-medium">MP PHOTO GUIDE</p>
            <p>Main Commercial Hub, Gandhi Nagar</p>
            <p>Bangalore, Karnataka 560009, India</p>
            <p className="pt-1 text-[#D4AF37]">Service Delivery Across All States in India</p>
            <p className="text-white font-mono pt-1">www.mpphotoguide.com</p>
            
            <div className="pt-3">
              <button
                onClick={onOpenGetQuote}
                className="bg-[#151515] border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#090909] font-['Inter'] text-xs font-bold py-2 px-4 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">request_quote</span>
                <span>Request Quotation</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#B8B8B8] font-['Inter']">
        <p>© {new Date().getFullYear()} MP PHOTO GUIDE. All Rights Reserved. Gandhi Nagar, Bangalore.</p>
        <p className="text-[#B8B8B8]/60">Authentic Manufacturer Warranties • Pan-India Delivery</p>
      </div>
    </footer>
  );
};
