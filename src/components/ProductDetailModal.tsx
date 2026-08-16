import React, { useState } from 'react';
import { Product } from '../types';
import { X, ShoppingBag, Sparkles, Calendar, CheckCircle2 } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestSubmit: (summary: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onRequestSubmit,
}) => {
  if (!product) return null;

  const [selectedWeight, setSelectedWeight] = useState<string>(
    product.weightOptions?.[0] || 'Standard Portion'
  );
  const [customMessage, setCustomMessage] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('Birthday');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [colorAccent, setColorAccent] = useState<string>('Ivory Cream');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const calculatedPrice = product.isKoreanCake || product.category === 'cake'
    ? selectedWeight === '2kg' ? product.price * 1.8 : selectedWeight === '0.5kg' ? product.price * 0.75 : product.price
    : product.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    const summary = `${product.name} (${selectedWeight}) - ₹${Math.round(calculatedPrice).toLocaleString('en-IN')}`;
    onRequestSubmit(summary);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative max-w-3xl w-full bg-[#FFFDF9] rounded-3xl overflow-hidden border border-[#E8DFC8] shadow-2xl my-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#2C1A11]/80 text-white hover:bg-[#6B1D2F] rounded-full transition-colors"
          aria-label="Close detail modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image Left */}
          <div className="md:col-span-5 bg-[#FAF7F2] aspect-square md:aspect-auto relative overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.isKoreanCake && (
              <div className="absolute top-4 left-4 bg-[#6B1D2F] text-white text-[10px] uppercase font-semibold px-3 py-1 rounded-full shadow-xs">
                Korean Minimalist
              </div>
            )}
          </div>

          {/* Form / Specs Right */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold block mb-1">
                {product.category.toUpperCase()} CREATION
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#2C1A11]">
                {product.name}
              </h3>
              <p className="font-serif font-bold text-[#6B1D2F] text-xl mt-1">
                ₹{Math.round(calculatedPrice).toLocaleString('en-IN')}
              </p>
            </div>

            <p className="text-xs text-[#3D281D]/80 font-light leading-relaxed">
              {product.longDescription || product.description}
            </p>

            {isSubmitted ? (
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-[#E8DFC8] text-center space-y-3 animate-fade-in">
                <CheckCircle2 className="w-8 h-8 text-[#6B1D2F] mx-auto" />
                <h4 className="font-serif text-lg font-semibold text-[#2C1A11]">
                  Request Registered!
                </h4>
                <p className="text-xs text-[#3D281D]/80">
                  We have saved your request for <strong>{product.name}</strong>. Our concierge will call you shortly to confirm timing.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-6 py-2 bg-[#2C1A11] text-white text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#6B1D2F] transition-colors"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-[#E8DFC8]/60">
                {/* Weight selection if applicable */}
                {product.weightOptions && (
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#2C1A11] font-semibold block mb-1.5">
                      Select Size / Weight
                    </label>
                    <div className="flex space-x-2">
                      {product.weightOptions.map((wt) => (
                        <button
                          type="button"
                          key={wt}
                          onClick={() => setSelectedWeight(wt)}
                          className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition-all ${
                            selectedWeight === wt
                              ? 'bg-[#2C1A11] text-white border-[#2C1A11]'
                              : 'bg-[#FAF7F2] text-[#3D281D] border-[#E8DFC8]'
                          }`}
                        >
                          {wt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Accent if Korean Cake */}
                {product.isKoreanCake && (
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#2C1A11] font-semibold block mb-1.5">
                      Preferred Color Accent
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Ivory Cream', 'Dusty Pink', 'Soft Lavender', 'Baby Blue', 'Butter Yellow'].map((color) => (
                        <button
                          type="button"
                          key={color}
                          onClick={() => setColorAccent(color)}
                          className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                            colorAccent === color
                              ? 'bg-[#6B1D2F] text-white border-[#6B1D2F]'
                              : 'bg-[#FAF7F2] text-[#3D281D] border-[#E8DFC8]'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom Message input */}
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#2C1A11] font-semibold block mb-1">
                    Custom Message on Cake / Card
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="e.g. Happy Birthday Ananya / Best Wishes"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>

                {/* Date & Occasion */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#2C1A11] font-semibold block mb-1">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11]"
                    >
                      <option value="Birthday">Birthday</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Celebration">Celebration</option>
                      <option value="Gift">Gift</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#2C1A11] font-semibold block mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#2C1A11] text-white hover:bg-[#6B1D2F] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all shadow-md flex items-center justify-center space-x-2 mt-4"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Request This Creation</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
