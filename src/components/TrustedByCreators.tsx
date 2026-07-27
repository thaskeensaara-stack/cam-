import React from 'react';
import { TESTIMONIALS } from '../data/showcaseData';

export const TrustedByCreators: React.FC = () => {
  const categories = [
    { name: 'Photographers', icon: 'photo_camera' },
    { name: 'Filmmakers & DPs', icon: 'movie' },
    { name: 'Studios & Soundstages', icon: 'domain' },
    { name: 'Production Houses', icon: 'video_camera_front' },
    { name: 'Educational Institutions', icon: 'school' },
    { name: 'Corporate Media Cells', icon: 'corporate_fare' }
  ];

  return (
    <section id="trusted" className="py-24 px-4 sm:px-8 lg:px-16 bg-[#090909] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Endorsements &amp; Case Studies
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Trusted by Creators
          </h2>
          <p className="font-['Inter'] text-sm text-[#B8B8B8] mt-3">
            From award-winning cinematographers to national broadcasting networks and design universities.
          </p>
        </div>

        {/* Creator Ecosystem Categories Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-16">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-[#151515] p-4 rounded-xl border border-white/[0.08] flex items-center justify-center gap-2 text-[#B8B8B8] text-xs font-['Inter'] font-medium"
            >
              <span className="material-symbols-outlined text-[#D4AF37] text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </div>
          ))}
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="glass-card p-8 rounded-2xl border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between shadow-xl relative"
            >
              <span className="material-symbols-outlined text-4xl text-[#D4AF37]/30 absolute top-6 right-6">
                format_quote
              </span>

              <div>
                <p className="font-['Inter'] text-xs sm:text-sm text-[#B8B8B8] leading-relaxed italic mb-8 relative z-10">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08]">
                <img
                  src={testimonial.avatarUrl}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]"
                />
                <div>
                  <h3 className="font-['Space_Grotesk'] text-sm font-bold text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-[11px] text-[#D4AF37] font-['Inter'] font-semibold">
                    {testimonial.role}
                  </p>
                  <p className="text-[10px] text-[#B8B8B8] font-['Inter']">
                    {testimonial.organization}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
