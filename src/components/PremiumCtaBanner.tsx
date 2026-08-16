import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

interface PremiumCtaBannerProps {
  onRequestCustomCake: () => void;
}

export const PremiumCtaBanner: React.FC<PremiumCtaBannerProps> = ({ onRequestCustomCake }) => {
  return (
    <section className="py-20 bg-[#FFFDF9] border-b border-[#E8DFC8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2C1A11] via-[#3D281D] to-[#4A121A] text-white p-8 sm:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Subtle Background Accent Image Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop"
              alt="Bakery background pattern"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-xl space-y-4 text-center md:text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#F9E8B2] font-semibold">
              BESPOKE CELEBRATIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
              Have Something Special in Mind?
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/85 font-light leading-relaxed">
              From intimate celebrations to unforgettable occasions, let us create something beautiful for your table.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0 w-full sm:w-auto">
            <button
              onClick={onRequestCustomCake}
              className="px-8 py-4 bg-[#FFFDF9] text-[#2C1A11] hover:bg-[#F9E8B2] hover:text-[#6B1D2F] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Request a Custom Cake</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#location"
              className="px-8 py-4 bg-transparent hover:bg-white/10 text-white border border-white/30 text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <MapPin className="w-4 h-4 text-[#F9E8B2]" />
              <span>Visit The Bakery</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
