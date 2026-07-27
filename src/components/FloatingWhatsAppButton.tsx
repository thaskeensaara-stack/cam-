import React from 'react';

export const FloatingWhatsAppButton: React.FC = () => {
  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello MP Photo Guide! I am interested in inquiring about professional cameras, lenses, and imaging equipment.");
    window.open(`https://wa.me/919880012345?text=${text}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-black p-3.5 sm:p-4 rounded-full shadow-[0_4px_25px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group border border-white/20"
      aria-label="Contact MP Photo Guide on WhatsApp"
      title="Chat on WhatsApp with MP Photo Guide"
    >
      <span className="material-symbols-outlined text-2xl font-bold">chat</span>
      <span className="hidden group-hover:inline font-['Inter'] text-xs font-bold uppercase tracking-wide pr-1">
        WhatsApp Expert
      </span>
    </button>
  );
};
