import React from 'react';
import { Gift, Package, Heart } from 'lucide-react';

export const PackagingSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFFDF9] border-b border-[#E8DFC8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Packaging Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] px-3.5 py-1 rounded-full border border-[#E8DFC8] text-[#6B1D2F]">
              <Gift className="w-3.5 h-3.5" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold">
                ARTISAN PRESENTATION
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#2C1A11] font-normal tracking-tight">
              Unboxing a Moment of Joy
            </h2>

            <div className="w-10 h-0.5 bg-[#6B1D2F]" />

            <p className="text-sm text-[#3D281D]/85 font-light leading-relaxed">
              Every order from The Pastry House is presented with the highest degree of care — wrapped in our signature matte cream cake boxes, tied with deep burgundy satin ribbons, and accompanied by a personalized hand-embossed thank you card.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E8DFC8] space-y-1">
                <Package className="w-4 h-4 text-[#6B1D2F]" />
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#2C1A11]">Matte Cream Boxes</h4>
                <p className="text-[11px] text-[#3D281D]/70 font-light">Custom rigid boxes designed for temperature stability.</p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E8DFC8] space-y-1">
                <Heart className="w-4 h-4 text-[#6B1D2F]" />
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#2C1A11]">Burgundy Satin Ribbon</h4>
                <p className="text-[11px] text-[#3D281D]/70 font-light">Hand-tied ribbons and minimalist thank-you cards.</p>
              </div>
            </div>
          </div>

          {/* Packaging Image Showcase */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#E8DFC8] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop"
                alt="The Pastry House Signature Cream Packaging"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A11]/60 via-transparent to-transparent p-8 flex flex-col justify-end text-white">
                <span className="text-xs font-serif text-[#F9E8B2] italic">
                  “The packaging was so delicate and gorgeous, it felt like opening a luxury gift.”
                </span>
                <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium mt-1">
                  — Riya Mehta, Regular Guest
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
