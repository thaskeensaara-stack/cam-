import React from 'react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      title: 'Authentic Products',
      description: '100% genuine inventory directly sourced from authorized brand distributors. Zero grey market or parallel imports.',
      icon: 'verified',
      highlight: 'Official Warranty Included'
    },
    {
      title: 'Expert Consultation',
      description: 'Our specialists are active cinematographers and photographers who help you configure the exact setup for your project.',
      icon: 'psychology',
      highlight: 'Personalized Gear Pairing'
    },
    {
      title: 'Competitive Pricing',
      description: 'Transparent, best-value quotations for individual creators, studios, and bulk institutional procurement across India.',
      icon: 'savings',
      highlight: 'GST Invoicing Available'
    },
    {
      title: 'Pan India Delivery',
      description: 'Insured high-security logistics with specialized shock-proof packaging dispatched directly to your doorstep or set location.',
      icon: 'local_shipping',
      highlight: 'Insured Doorstep Dispatch'
    },
    {
      title: 'After Sales Support',
      description: 'Dedicated technical calibration, firmware updates, sensor cleaning guidance, and official warranty escalation handling.',
      icon: 'support_agent',
      highlight: 'Lifetime Technical Advisory'
    }
  ];

  return (
    <section id="why-us" className="py-24 px-4 sm:px-8 lg:px-16 bg-[#090909] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              The MP Guarantee
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Why Choose Us
          </h2>
          <p className="font-['Inter'] text-sm text-[#B8B8B8] mt-3">
            Trusted by top cinematographers, studios, and creators across India for optical excellence and integrity.
          </p>
        </div>

        {/* Premium Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="glass-card p-8 rounded-2xl border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-300 relative group flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#090909] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-6 group-hover:scale-110 group-hover:border-[#D4AF37] transition-all">
                  <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                </div>

                <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {pillar.title}
                </h3>

                <p className="font-['Inter'] text-xs text-[#B8B8B8] leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-[11px] font-['Inter'] font-semibold text-[#D4AF37]">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                <span>{pillar.highlight}</span>
              </div>
            </div>
          ))}

          {/* Banner Card */}
          <div className="glass-card p-8 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#151515] to-[#1f1a0a] flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37] text-[#090909] flex items-center justify-center font-bold mb-6">
                <span className="material-symbols-outlined text-2xl">storefront</span>
              </div>

              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white mb-2">
                Gandhi Nagar Showroom
              </h3>

              <p className="font-['Inter'] text-xs text-[#B8B8B8] leading-relaxed">
                Step into our flagship Bangalore location to test cameras, lenses, and lighting rigs in person before finalizing your decision.
              </p>
            </div>

            <div className="pt-6">
              <span className="text-xs text-[#D4AF37] font-bold font-['Inter'] uppercase tracking-wider block mb-1">Location</span>
              <span className="text-xs text-white">Gandhi Nagar, Bangalore • India</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
