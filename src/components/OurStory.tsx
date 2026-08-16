import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Award, Heart } from 'lucide-react';

interface OurStoryProps {
  onLearnMore?: () => void;
}

export const OurStory: React.FC<OurStoryProps> = ({ onLearnMore }) => {
  return (
    <section id="story" className="py-24 bg-[#FDFCF8] border-b border-[#1C110D]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Image Collage Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#1C110D]/10 bg-[#FAF7F2]">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop"
                alt="Pastry Chef Crafting at The Pastry House Studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C110D]/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <p className="text-[10px] uppercase tracking-widest text-[#F9E8B2] font-bold">
                  ARTISANAL BAKERY STUDIO
                </p>
                <p className="text-sm font-serif font-bold text-white mt-0.5">
                  Handcrafted with French Normandy Butter & Organic Fresh Strawberries
                </p>
              </div>
            </div>

            {/* Floating Overlapping Card */}
            <div className="absolute -bottom-8 -right-4 sm:-bottom-8 sm:-right-8 w-52 sm:w-64 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FDFCF8] hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"
                alt="Choux Pastry Details"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text Story Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 space-y-6 lg:pl-4"
          >
            <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-[#1C110D]/10 px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
                THE BRAND STORY
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black leading-[0.98] tracking-tight">
              Made With Love,<br />
              <span className="italic font-light text-[#600E16]">Baked With Passion.</span>
            </h2>

            <div className="space-y-4 text-base text-[#1C110D]/80 font-light leading-relaxed">
              <p>
                The Pastry House creates handcrafted cakes and desserts with meticulous attention to detail, beautiful presentation, and high-quality ingredients. Inspired by Seoul's boutique cake culture and classic European pâtisseries, every cake is made to order with fresh whipped cream and soft chiffon sponges.
              </p>
              <p className="text-sm text-[#1C110D]/70">
                From our signature Korean strawberry cakes to delicate vintage buttercream creations, we ensure every celebration receives a piece of edible art crafted with warmth and love.
              </p>
            </div>

            <div className="pt-4 flex items-center space-x-6">
              <a
                href="#experience"
                className="px-8 py-4 bg-[#1C110D] text-white hover:bg-[#600E16] text-xs uppercase tracking-[0.2em] font-bold rounded-none transition-all duration-300 shadow-lg flex items-center space-x-3 group"
              >
                <span>Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="flex items-center space-x-2 text-xs font-semibold text-[#1C110D]/70">
                <Heart className="w-4 h-4 text-[#600E16] fill-[#600E16]" />
                <span>Small Batch • Fresh Daily</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
