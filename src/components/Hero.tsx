import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Star, Heart, Award } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onCreateCake: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onCreateCake }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 bg-[#FDFCF8] overflow-hidden border-b border-[#1C110D]/10"
    >
      {/* Background Soft Studio Ambient Gradients */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#F9F7F2] via-[#FAF7F2]/50 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#E8B4B8]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT SIDE: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-8"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-[#1C110D]/15 px-4 py-1.5 rounded-full shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
              <span className="text-[11px] uppercase tracking-[0.35em] font-bold text-[#600E16]">
                BAKED WITH LOVE
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[80px] font-black leading-[0.95] tracking-tight text-[#1C110D]">
              Sweet Moments,<br />
              <span className="italic font-light text-[#600E16]">Beautifully Baked.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#1C110D]/80 font-light leading-relaxed max-w-lg">
              Elegant cakes and handcrafted desserts made to make every celebration unforgettable.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={onExploreMenu}
                className="px-8 py-4 bg-[#600E16] text-white hover:bg-[#1C110D] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3 group cursor-pointer"
              >
                <span>Explore Cakes</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onCreateCake}
                className="px-8 py-4 bg-white text-[#1C110D] hover:bg-[#1C110D] hover:text-white border border-[#1C110D] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 flex items-center justify-center cursor-pointer shadow-2xs"
              >
                Order Your Cake
              </button>
            </div>

            {/* Social Proof / Badges */}
            <div className="pt-6 border-t border-[#1C110D]/10 flex flex-wrap items-center gap-6 text-xs text-[#1C110D]/70 font-medium">
              <div className="flex items-center space-x-2">
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-[#1C110D]">4.9★</span>
                <span className="text-[#1C110D]/50">(500+ Reviews)</span>
              </div>
              <div className="h-3 w-px bg-[#1C110D]/20 hidden sm:block" />
              <div className="flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-[#600E16]" />
                <span>Indore's Premier Pâtisserie</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Editorial Cake Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg lg:max-w-none">
              {/* Decorative Frame Container */}
              <div className="relative aspect-[4/5] sm:aspect-[1/1] lg:aspect-[4/5] rounded-3xl overflow-hidden bg-[#FAF7F2] border border-[#1C110D]/10 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop"
                  alt="Korean Minimalist Celebration Cake with Strawberries"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Soft gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C110D]/40 via-transparent to-transparent opacity-60" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#1C110D]/10 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#600E16] font-bold block">
                      SEOUL MINIMALIST
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#1C110D]">
                      Korean Strawberry Chantilly
                    </h3>
                  </div>
                  <span className="text-xs font-serif font-black text-[#600E16] bg-[#FAF7F2] px-3 py-1.5 rounded-xl border border-[#1C110D]/10">
                    From ₹1,699
                  </span>
                </div>
              </div>

              {/* Top Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -top-4 -left-4 sm:top-6 sm:-left-6 bg-[#1C110D] text-white p-4 rounded-2xl shadow-xl border border-white/20 flex items-center space-x-3 z-10"
              >
                <div className="w-10 h-10 rounded-xl bg-[#600E16] flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-white fill-white/20" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#F9E8B2] font-bold">
                    100% Handcrafted
                  </p>
                  <p className="text-xs font-semibold text-white">
                    Korean & European Aesthetics
                  </p>
                </div>
              </motion.div>

              {/* Bottom Right Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-4 -right-4 sm:bottom-8 sm:-right-6 bg-white text-[#1C110D] p-3.5 px-5 rounded-2xl shadow-xl border border-[#1C110D]/10 flex items-center space-x-3 z-10 hidden sm:flex"
              >
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Baking Fresh Today
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
