import React, { useState } from 'react';
import { ShowcaseItem } from '../types';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: ShowcaseItem[];
  onRemoveItem: (id: string) => void;
  onClearList: () => void;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearList,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Bangalore');
  const [inquiryType, setInquiryType] = useState('Showroom Purchase');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClearList();
      onClose();
    }, 2800);
  };

  const handleWhatsAppSend = () => {
    if (items.length === 0) return;
    const itemList = items.map(i => `• ${i.name} (${i.brand})`).join('\n');
    const msg = `Hello MP Photo Guide Bangalore! 👋\n\nI am interested in receiving official brand consultation and a quote for the following equipment:\n\n${itemList}\n\nType: ${inquiryType}\nName: ${name || 'Interested Creator'}\nCity: ${city}`;
    window.open(`https://wa.me/919880012345?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#090909]/90 backdrop-blur-xl flex justify-end animate-fade-in">
      {/* Backdrop click */}
      <div className="flex-1 cursor-pointer" onClick={onClose} />

      {/* Drawer Container */}
      <div className="w-full max-w-lg bg-[#151515] border-l border-white/10 h-full flex flex-col justify-between p-6 shadow-2xl relative text-white overflow-y-auto">
        {/* Header */}
        <div>
          <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl">assignment</span>
              <h2 className="font-['Space_Grotesk'] text-xl font-bold">Equipment Inquiry List</h2>
            </div>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {submitted ? (
            <div className="text-center py-16 space-y-4">
              <span className="material-symbols-outlined text-6xl text-[#D4AF37] animate-bounce">
                verified
              </span>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold">Inquiry Specification Sent!</h3>
              <p className="text-xs text-[#B8B8B8] leading-relaxed">
                Our Gandhi Nagar Bangalore equipment specialists will contact <strong className="text-white">{phone}</strong> shortly with official availability and brand quotes.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-4 text-zinc-400">
              <span className="material-symbols-outlined text-5xl text-[#D4AF37]/50">
                assignment_late
              </span>
              <p className="font-['Space_Grotesk'] text-lg text-white font-semibold">Your Inquiry List is Empty</p>
              <p className="text-xs text-[#B8B8B8] max-w-xs mx-auto">
                Explore our collections and click "Inquire Equipment" on any item to build your customized quotation.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              <div className="space-y-3 max-h-[38vh] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-[#090909] p-3 rounded-xl border border-white/10 items-center justify-between"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg border border-white/10 bg-[#151515] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white truncate font-['Space_Grotesk']">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#D4AF37] font-medium">
                        {item.brand} • {item.subCategory}
                      </p>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer"
                      title="Remove from list"
                    >
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* User Contact Form */}
              <form onSubmit={handleSubmitQuote} className="space-y-3 pt-2 font-['Inter']">
                <p className="text-xs font-semibold uppercase text-[#D4AF37] tracking-wider">
                  Contact Details for Quotation:
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-[#090909] text-white text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-[#090909] text-white text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="City (e.g. Bangalore, Mumbai)"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-[#090909] text-white text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="bg-[#090909] text-white text-xs p-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Showroom Purchase">Showroom Purchase</option>
                    <option value="Institutional Order">Institutional Order</option>
                    <option value="Technical Advisory">Technical Advisory</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#D4AF37] hover:brightness-110 text-[#090909] font-bold py-3 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg uppercase text-xs tracking-wider"
                  >
                    <span className="material-symbols-outlined text-lg">send</span>
                    <span>Submit Inquiry Sheet</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="w-full bg-[#25D366] text-black font-bold py-3 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg text-xs uppercase tracking-wider"
                  >
                    <span className="material-symbols-outlined text-lg">chat</span>
                    <span>Send Inquiry via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-white/10 text-center text-[10px] text-zinc-500 font-['Inter']">
          MP Photo Guide • Gandhi Nagar, Bangalore • Official Brand Warranties
        </div>
      </div>
    </div>
  );
};
