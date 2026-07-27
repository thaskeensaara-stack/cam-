import React from 'react';

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRequestService }) => {
  const services = [
    {
      title: 'Camera Sales',
      description: 'Authorized full-frame mirrorless, medium format, and digital rangefinders with official brand warranty.',
      icon: 'photo_camera'
    },
    {
      title: 'Lens Sales',
      description: 'Prime, zoom, telephoto, macro, and cine lenses across Sony G Master, Canon RF, Nikon Z, Leica, and Zeiss.',
      icon: 'center_focus_strong'
    },
    {
      title: 'Photography Equipment',
      description: 'Tripods, gimbals, camera cages, memory cards, V-mount batteries, lens filters, and protective flight cases.',
      icon: 'camera'
    },
    {
      title: 'Video Production Gear',
      description: 'Cinema cameras, anamorphic optics, wireless video transmitters, matte boxes, and wireless follow focus rigs.',
      icon: 'videocam'
    },
    {
      title: 'Studio Setup Solutions',
      description: 'Turnkey studio engineering: high-CRI LED grids, C-stands, acoustic treatment, motorized backdrops, and product tables.',
      icon: 'light_mode'
    },
    {
      title: 'Professional Audio Equipment',
      description: 'Wireless lavaliers, RF shotgun microphones, 32-bit float audio recorders, boom poles, and studio monitoring headphones.',
      icon: 'mic'
    },
    {
      title: 'Drone Sales',
      description: 'DJI professional cinematography drones, flight batteries, ND filter sets, and smart remote controllers.',
      icon: 'flight_takeoff'
    },
    {
      title: 'Equipment Consultation',
      description: 'One-on-one technical advisory with active cinematographers to configure the optimal kit for your production budget.',
      icon: 'psychology'
    },
    {
      title: 'Bulk Orders',
      description: 'Specialized volume pricing for production houses, advertising agencies, and studio chains with custom invoicing.',
      icon: 'inventory_2'
    },
    {
      title: 'Corporate & Institutional Sales',
      description: 'Procurement packages for film institutes, universities, corporate media cells, and government departments.',
      icon: 'corporate_fare'
    }
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-8 lg:px-16 bg-[#090909] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Capabilities &amp; Solutions
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Our Services
          </h2>
          <p className="font-['Inter'] text-sm text-[#B8B8B8] mt-3">
            End-to-end sales, technical consultation, studio engineering, and institutional procurement services.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-[#151515] p-6 rounded-2xl border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#090909] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-4 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#090909] transition-all">
                  <span className="material-symbols-outlined text-xl">{service.icon}</span>
                </div>

                <h3 className="font-['Space_Grotesk'] text-base font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>

                <p className="font-['Inter'] text-xs text-[#B8B8B8] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <button
                onClick={() => onRequestService(service.title)}
                className="w-full py-2 px-3 rounded-lg bg-[#090909] border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-['Inter'] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Request Details</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
