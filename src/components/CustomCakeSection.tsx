import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Send, Upload, Heart, CheckCircle2 } from 'lucide-react';

interface CustomCakeSectionProps {
  onOpenCustomInquiry: () => void;
}

export const CustomCakeSection: React.FC<CustomCakeSectionProps> = ({ onOpenCustomInquiry }) => {
  return (
    <section id="custom-cake" className="py-24 bg-[#1C110D] text-[#FDFCF8] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#600E16]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 sm:space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#F9E8B2]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#F9E8B2] font-bold">
                BESPOKE DESIGN STUDIO
              </span>
            </div>

            <h2 className="font-serif text-5xl sm:text-7xl font-black tracking-tight leading-[0.95]">
              Your Idea.<br />
              <span className="italic font-light text-[#F9E8B2]">Our Cake.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#FDFCF8]/80 font-light leading-relaxed max-w-xl">
              Have something special in mind? Share your inspiration photo, Pinterest mood board, or custom request and we'll turn it into a beautiful handcrafted cake.
            </p>

            <div className="space-y-3 pt-2 text-xs text-[#FDFCF8]/70 font-light">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-[#F9E8B2] shrink-0" />
                <span>Korean Minimalist, Vintage Piping, Ribbon Borders & Custom Lettering</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-[#F9E8B2] shrink-0" />
                <span>Select your exact flavor, shape, size & preferred delivery date</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-[#F9E8B2] shrink-0" />
                <span>Direct WhatsApp consultation with our lead pastry chef</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenCustomInquiry}
                className="px-8 py-4 bg-[#600E16] text-white hover:bg-white hover:text-[#1C110D] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-xl flex items-center justify-center space-x-3 group cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Your Inspiration</span>
              </button>
            </div>
          </motion.div>

          {/* Visual Showcase Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] sm:aspect-[1/1] lg:aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=1200&auto=format&fit=crop"
                alt="Custom Handcrafted Celebration Cake"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C110D] via-transparent to-transparent opacity-60" />

              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#1C110D]/90 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-[#F9E8B2] font-bold">
                    Bespoke Creation #482
                  </span>
                  <span className="flex items-center space-x-1 text-xs text-white/80">
                    <Heart className="w-3.5 h-3.5 text-[#E8B4B8] fill-[#E8B4B8]" />
                    <span>User Inspiration</span>
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Dusty Pink Vintage Ribbon & Pearl Lace
                </h3>
                <p className="text-xs text-white/70 font-light">
                  Custom request designed from a Pinterest client reference board.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
