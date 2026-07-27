import React from 'react';

interface ContactSectionProps {
  onOpenWhatsApp: () => void;
  onRequestQuote: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenWhatsApp,
  onRequestQuote,
}) => {
  const handleCall = () => {
    window.location.href = 'tel:+919880012345';
  };

  const handleEmail = () => {
    window.location.href = 'mailto:info@mpphotoguide.com?subject=Equipment%20Inquiry%20-%20MP%20Photo%20Guide';
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 lg:px-16 bg-[#090909] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Get in Touch
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
            MP PHOTO GUIDE
          </h2>
          <p className="font-['Space_Grotesk'] text-base sm:text-xl text-[#D4AF37] font-semibold mt-2">
            Deals in All Types of Cameras &amp; Photographic Goods
          </p>
          <p className="font-['Inter'] text-xs text-[#B8B8B8] mt-1">
            Gandhi Nagar, Bangalore • Service Delivery Across India • www.mpphotoguide.com
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Action Cards */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Showroom Details Card */}
            <div className="bg-[#151515] p-8 rounded-2xl border border-white/[0.08] shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-[#D4AF37] text-2xl">storefront</span>
                <div>
                  <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">Gandhi Nagar Showroom</h3>
                  <p className="text-xs text-[#B8B8B8]">Bangalore Flagship Location</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-[#B8B8B8] font-['Inter'] mb-6">
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#D4AF37] text-base shrink-0">location_on</span>
                  <span>Gandhi Nagar, Main Commercial District, Bangalore, Karnataka 560009, India</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#D4AF37] text-base shrink-0">local_shipping</span>
                  <span>Insured Express Logistics &amp; Service Delivery Across India</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#D4AF37] text-base shrink-0">language</span>
                  <a href="https://www.mpphotoguide.com" target="_blank" rel="noreferrer" className="text-white hover:text-[#D4AF37] underline">
                    www.mpphotoguide.com
                  </a>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={onOpenWhatsApp}
                  className="bg-[#25D366] text-black font-['Inter'] font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:brightness-110 transition-all cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  <span>WhatsApp</span>
                </button>

                <button
                  onClick={handleCall}
                  className="bg-[#151515] border border-white/20 text-white font-['Inter'] font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:border-[#D4AF37] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg text-[#D4AF37]">call</span>
                  <span>Call Us</span>
                </button>

                <button
                  onClick={handleEmail}
                  className="bg-[#151515] border border-white/20 text-white font-['Inter'] font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:border-[#D4AF37] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg text-[#D4AF37]">mail</span>
                  <span>Email</span>
                </button>

                <button
                  onClick={onRequestQuote}
                  className="bg-[#D4AF37] text-[#090909] font-['Inter'] font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:brightness-110 transition-all cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-lg">request_quote</span>
                  <span>Quote</span>
                </button>
              </div>
            </div>

            {/* Timings & Support Box */}
            <div className="bg-[#151515] p-6 rounded-2xl border border-white/[0.08] flex items-center justify-between text-xs text-[#B8B8B8]">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#D4AF37] text-2xl">schedule</span>
                <div>
                  <p className="text-white font-bold font-['Space_Grotesk']">Showroom Business Hours</p>
                  <p>Monday – Saturday: 10:00 AM – 8:30 PM</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-bold uppercase">Open Today</span>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Location Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#151515] rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl relative">
              <div className="p-4 bg-[#090909] border-b border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#D4AF37]">map</span>
                  <span className="font-['Space_Grotesk'] text-xs font-bold text-white uppercase tracking-wider">
                    Google Maps Location • Gandhi Nagar, Bangalore
                  </span>
                </div>
                <a
                  href="https://maps.google.com/?q=Gandhi+Nagar+Bangalore"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-[#D4AF37] hover:underline flex items-center gap-1"
                >
                  <span>Open Maps</span>
                  <span className="material-symbols-outlined text-xs">open_in_new</span>
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="w-full h-[380px] relative bg-[#090909]">
                <iframe
                  title="MP PHOTO GUIDE Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.892348574921!2d77.5755!3d12.9785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae160533333333%3A0x1!2sGandhi+Nagar%2C+Bengaluru%2C+Karnataka+560009!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-4 bg-[#090909] border-t border-white/[0.08] text-center text-xs text-[#B8B8B8]">
                <span>Visit our showroom for live optical testing &amp; hands-on gear demonstration</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
