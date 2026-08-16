import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send, CheckCircle2, ShoppingBag, Calendar, Phone, User, MapPin } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCakeType?: string;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  initialCakeType = 'Korean Minimalist',
}) => {
  const [cakeType, setCakeType] = useState<string>(initialCakeType);
  const [cakeSize, setCakeSize] = useState<string>('0.5kg (4-inch)');
  const [flavour, setFlavour] = useState<string>('Korean Strawberry');
  const [dateRequired, setDateRequired] = useState<string>('');
  const [customMessage, setCustomMessage] = useState<string>('');
  const [inspirationNotes, setInspirationNotes] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#1C110D]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative max-w-2xl w-full bg-[#FDFCF8] rounded-3xl overflow-hidden border border-[#1C110D]/10 shadow-2xl my-8 p-6 sm:p-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-9 h-9 rounded-full bg-[#FAF7F2] hover:bg-[#600E16] text-[#1C110D] hover:text-white border border-[#1C110D]/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {isSubmitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#600E16] text-[#600E16] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
                  ORDER INQUIRY RECEIVED
                </span>
                <h3 className="font-serif text-3xl font-black text-[#1C110D]">
                  Thank You, {customerName || 'Dear Guest'}!
                </h3>
                <p className="text-sm text-[#1C110D]/75 font-light max-w-md mx-auto leading-relaxed">
                  Your order details for a <strong>{cakeType}</strong> ({flavour}, {cakeSize}) have been registered. Our pastry team will contact you on <strong>{customerPhone}</strong> via WhatsApp within 30 minutes to finalize details.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="px-8 py-3.5 bg-[#1C110D] text-white text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-[#600E16] transition-colors shadow-md cursor-pointer"
              >
                Back to The Pastry House
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Header */}
              <div className="space-y-1 pr-8">
                <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-[#1C110D]/10 px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#600E16] font-bold">
                    ORDER / INQUIRY FORM
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-black text-[#1C110D]">
                  Order Your Cake
                </h3>
                <p className="text-xs text-[#1C110D]/70 font-light">
                  Select your options below and our master pâtissier will assemble your handcrafted cake.
                </p>
              </div>

              {/* Step 1: Cake Type & Size */}
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-wider text-[#1C110D] font-bold block">
                  1. Cake Type / Style
                </label>
                <select
                  value={cakeType}
                  onChange={(e) => setCakeType(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#1C110D]/10 rounded-xl text-xs font-semibold text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                >
                  <option value="Korean Minimalist">Korean Minimalist Celebration Cake</option>
                  <option value="Bento Cake">Bento Cake (4-inch mini box cake)</option>
                  <option value="Vintage Heart Cake">Vintage Heart Cake (Lace piping & ribbons)</option>
                  <option value="Custom Lettering Cake">Custom Handwritten Script Lettering Cake</option>
                  <option value="Signature Celebration Cake">Signature Multi-Layer Pâtisserie Cake</option>
                  <option value="Bespoke Design">Bespoke Custom Mood Board Cake</option>
                </select>
              </div>

              {/* Step 2: Size & Flavour */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-[#1C110D] font-bold block">
                    2. Cake Size / Portion
                  </label>
                  <select
                    value={cakeSize}
                    onChange={(e) => setCakeSize(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#1C110D]/10 rounded-xl text-xs font-semibold text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                  >
                    <option value="0.5kg (4-inch)">0.5kg (2–4 Servings / Bento)</option>
                    <option value="1kg (6-inch)">1.0kg (6–8 Servings)</option>
                    <option value="2kg (8-inch)">2.0kg (12–16 Servings)</option>
                    <option value="Custom Size">Tiered / Custom Multi-Kg</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-[#1C110D] font-bold block">
                    3. Signature Flavour
                  </label>
                  <select
                    value={flavour}
                    onChange={(e) => setFlavour(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#1C110D]/10 rounded-xl text-xs font-semibold text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                  >
                    <option value="Korean Strawberry">Korean Strawberry Chantilly</option>
                    <option value="Belgian Dark Chocolate">Belgian 70% Dark Chocolate</option>
                    <option value="Tahitian Vanilla">Tahitian Vanilla Chiffon</option>
                    <option value="Classic Red Velvet">Classic Red Velvet Cream Cheese</option>
                    <option value="Sicilian Pistachio">Sicilian Pistachio Praline</option>
                    <option value="Lotus Biscoff Crunch">Lotus Biscoff Crunch</option>
                    <option value="Cookies & Cream">Cookies & Cream</option>
                    <option value="Salted Butterscotch">Salted Butterscotch Caramel</option>
                  </select>
                </div>
              </div>

              {/* Step 3: Date & Custom Message */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-[#1C110D] font-bold block">
                    4. Date Required
                  </label>
                  <input
                    type="date"
                    required
                    value={dateRequired}
                    onChange={(e) => setDateRequired(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#1C110D]/10 rounded-xl text-xs font-semibold text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-[#1C110D] font-bold block">
                    5. Message on Cake
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    placeholder="e.g. Happy Birthday Ananya / 21st Year"
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#1C110D]/10 rounded-xl text-xs font-semibold text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                  />
                </div>
              </div>

              {/* Inspiration Note */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-wider text-[#1C110D] font-bold block">
                  6. Design Inspiration / Special Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention color preferences (e.g., dusty pink, ivory), piping styles, or Pinterest reference details..."
                  value={inspirationNotes}
                  onChange={(e) => setInspirationNotes(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#1C110D]/10 rounded-xl text-xs text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                />
              </div>

              {/* Step 4: Contact Details */}
              <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#1C110D]/10 space-y-3">
                <span className="text-[10px] uppercase tracking-widest text-[#600E16] font-bold block">
                  7. Contact Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#1C110D]/10 rounded-xl text-xs text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Phone Number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#1C110D]/10 rounded-xl text-xs text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Delivery Address / City Locality"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#1C110D]/10 rounded-xl text-xs text-[#1C110D] focus:outline-none focus:border-[#600E16]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-[#600E16] hover:bg-[#1C110D] text-white text-xs uppercase tracking-[0.2em] font-bold rounded-xl transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Order Inquiry</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
