import React from 'react';
import { IMAGES, STATS } from '../data/showcaseData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto bg-[#090909]">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-[#151515] border border-[#D4AF37]/30 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          <span className="font-['Inter'] text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
            About MP Photo Guide
          </span>
        </div>
        
        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
          Empowering Creativity Through World-Class Imaging Solutions
        </h2>

        <div className="w-16 h-[2px] bg-[#D4AF37] rounded-full mb-8" />
      </div>

      {/* Main Grid: Content + Editorial Imagery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        
        {/* Left Column: Story & Mission */}
        <div className="lg:col-span-7 space-y-6 text-[#B8B8B8] font-['Inter'] text-base leading-relaxed">
          <p className="text-white text-lg sm:text-xl font-light leading-relaxed">
            MP Photo Guide is a premier destination for professional cameras, lenses, lighting systems, drones, audio equipment, and photography accessories.
          </p>

          <p>
            With years of industry experience and a commitment to authenticity, we serve photographers, videographers, studios, production houses, educational institutions, and businesses across India.
          </p>

          <p className="text-white font-medium italic border-l-2 border-[#D4AF37] pl-4 py-1">
            "Our focus is not just on selling equipment—but on helping creators choose the right tools for every project."
          </p>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
            <div className="bg-[#151515] p-5 rounded-xl border border-white/[0.08]">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl mb-2">stars</span>
              <h3 className="font-['Space_Grotesk'] text-white font-bold text-sm uppercase tracking-wide mb-1">Our Mission</h3>
              <p className="text-xs text-[#B8B8B8]">To bridge world-class optical precision with India's vibrant creative industry.</p>
            </div>

            <div className="bg-[#151515] p-5 rounded-xl border border-white/[0.08]">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl mb-2">history_edu</span>
              <h3 className="font-['Space_Grotesk'] text-white font-bold text-sm uppercase tracking-wide mb-1">Deep Experience</h3>
              <p className="text-xs text-[#B8B8B8]">15+ years of hands-on technical optical mastery in Gandhi Nagar, Bangalore.</p>
            </div>

            <div className="bg-[#151515] p-5 rounded-xl border border-white/[0.08]">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl mb-2">workspace_premium</span>
              <h3 className="font-['Space_Grotesk'] text-white font-bold text-sm uppercase tracking-wide mb-1">Industry Expertise</h3>
              <p className="text-xs text-[#B8B8B8]">Direct authorized relationships with Sony, Leica, Canon, Nikon, ARRI &amp; RED.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Showroom & Creators Editorial Image Collage */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#151515] group">
            <img
              src={IMAGES.showroomInterior}
              alt="MP Photo Guide Flagship Showroom in Gandhi Nagar Bangalore"
              className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-80" />
            
            {/* Overlay Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-[#151515]/90 backdrop-blur-md p-5 rounded-xl border border-[#D4AF37]/30 flex items-center justify-between">
              <div>
                <p className="font-['Space_Grotesk'] text-white font-bold text-sm uppercase">Gandhi Nagar Showroom</p>
                <p className="text-xs text-[#B8B8B8]">Visit for hands-on optical testing</p>
              </div>
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl">pin_drop</span>
            </div>
          </div>
        </div>

      </div>

      {/* Statistics Counter Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/[0.08]">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-[#151515] p-6 rounded-xl border border-white/[0.08] hover:border-[#D4AF37]/40 transition-colors">
            <p className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-[#D4AF37] mb-1">
              {stat.value}
            </p>
            <p className="font-['Space_Grotesk'] text-white font-bold text-sm mb-1">
              {stat.label}
            </p>
            <p className="font-['Inter'] text-xs text-[#B8B8B8]">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
