import React, { useState } from 'react';

interface GetQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledCategory?: string;
}

export const GetQuoteModal: React.FC<GetQuoteModalProps> = ({ isOpen, onClose, prefilledCategory }) => {
  const [selectedBrand, setSelectedBrand] = useState('All Preferred Brands');
  const [category, setCategory] = useState(prefilledCategory || 'Camera Systems');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bangalore');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#090909]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="bg-[#151515] border border-[#D4AF37]/40 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-white my-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white bg-[#090909] p-2 rounded-full border border-white/10 cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
          <span className="material-symbols-outlined text-2xl">request_quote</span>
          <span className="text-xs font-semibold uppercase tracking-wider font-['Inter']">Official Quote Engine</span>
        </div>

        <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white mb-1">
          Request Official Quotation
        </h2>
        <p className="text-xs sm:text-sm text-[#B8B8B8] mb-6">
          Tailored equipment quotes for production houses, studios, institutions, and independent creators across India.
        </p>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <span className="material-symbols-outlined text-6xl text-[#D4AF37] animate-bounce">
              verified
            </span>
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white">Quote Request Received!</h3>
            <p className="text-xs text-[#B8B8B8] max-w-md mx-auto leading-relaxed">
              Our senior optical advisory team at MP Photo Guide in Gandhi Nagar, Bangalore will prepare your official specification sheet and get in touch with you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-['Inter']">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">Equipment Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Camera Systems">Camera Systems (Mirrorless, Cinema, DSLR)</option>
                  <option value="Lenses & Optics">Lenses &amp; Optics (Prime, Zoom, Cine)</option>
                  <option value="Lighting & Studio">Lighting &amp; Studio Systems</option>
                  <option value="Professional Audio">Professional Audio &amp; Recorders</option>
                  <option value="Drones & Aerial">Drones &amp; Aerial Cinematography</option>
                  <option value="Accessories & Rigging">Accessories, Bags &amp; Rigging</option>
                  <option value="Bulk / Institutional">Bulk / Corporate Institutional Sales</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">Brand Preference</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="All Preferred Brands">All Preferred Brands</option>
                  <option value="Sony">Sony / Sony G Master</option>
                  <option value="Canon">Canon / Canon RF</option>
                  <option value="Nikon">Nikon / Nikon Z</option>
                  <option value="Leica">Leica Camera</option>
                  <option value="Fujifilm">Fujifilm GFX / X-Series</option>
                  <option value="ARRI">ARRI Cinema Systems</option>
                  <option value="Godox">Godox Studio Lighting</option>
                  <option value="DJI">DJI Drones &amp; Gimbals</option>
                  <option value="Sennheiser / Rode">Sennheiser / Rode Audio</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="name@studio.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">City / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Bangalore, Mumbai, Delhi"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#B8B8B8] mb-1">Specific Equipment Models or Project Notes</label>
              <textarea
                rows={3}
                placeholder="List specific models, lens focal lengths, quantity, or studio setup requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#090909] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] hover:brightness-110 text-[#090909] font-bold py-3.5 px-6 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xl uppercase text-xs tracking-wider"
            >
              <span className="material-symbols-outlined text-lg">send</span>
              <span>Submit Quotation Request</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
