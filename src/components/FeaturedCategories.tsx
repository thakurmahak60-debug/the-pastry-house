import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface CategoryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  badge?: string;
  tag: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'bento',
    title: 'Bento Cakes',
    description: 'Miniature 4-inch aesthetic cakes served in eco-friendly sugar cane bento boxes.',
    imageUrl: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=800&auto=format&fit=crop',
    badge: 'Trending in Seoul',
    tag: 'bento',
  },
  {
    id: 'vintage',
    title: 'Vintage Cakes',
    description: 'Victorian-inspired lace piping, soft ribbon borders & pastel buttercream swirls.',
    imageUrl: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop',
    badge: 'Classic Aesthetic',
    tag: 'vintage',
  },
  {
    id: 'signature',
    title: 'Signature Cakes',
    description: 'Multi-layer Belgian chocolate, Japanese vanilla chiffon & fresh berry compote.',
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
    badge: 'Master Pâtissier',
    tag: 'signature',
  },
  {
    id: 'birthday',
    title: 'Birthday Cakes',
    description: 'Custom handwritten script, festive pastel tones & sparkling candle toppers.',
    imageUrl: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop',
    tag: 'birthday',
  },
  {
    id: 'custom',
    title: 'Custom Cakes',
    description: 'Bespoke celebration showstoppers created directly from your mood board.',
    imageUrl: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=800&auto=format&fit=crop',
    badge: 'Bespoke Studio',
    tag: 'custom',
  },
  {
    id: 'desserts',
    title: 'Cupcakes & Desserts',
    description: 'Handcrafted French tarts, flaky croissants, eclairs & gourmet cupcakes.',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop',
    tag: 'desserts',
  },
];

interface FeaturedCategoriesProps {
  onSelectCategory: (tag: string) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({ onSelectCategory }) => {
  return (
    <section id="cakes" className="py-24 bg-[#FDFCF8] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-[#1C110D]/10 px-4 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
              CURATED CREATIONS
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black tracking-tight leading-tight">
            Made for Your Sweetest Moments
          </h2>
          <p className="text-base text-[#1C110D]/70 font-light leading-relaxed max-w-2xl mx-auto">
            Handcrafted cakes designed to make every celebration a little more special.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => onSelectCategory(cat.tag)}
              className="group bg-[#FAF7F2] border border-[#1C110D]/10 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              {/* Image Box */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3ECE1]">
                <img
                  src={cat.imageUrl}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C110D]/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                {cat.badge && (
                  <span className="absolute top-4 left-4 bg-[#1C110D] text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-md">
                    {cat.badge}
                  </span>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1C110D] group-hover:text-[#600E16] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#1C110D]/70 font-light leading-relaxed mt-2">
                    {cat.description}
                  </p>
                </div>

                {/* Explore Button */}
                <div className="pt-4 border-t border-[#1C110D]/10 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#1C110D] group-hover:text-[#600E16] transition-colors">
                  <span>Explore Collection</span>
                  <div className="w-8 h-8 rounded-full bg-white group-hover:bg-[#600E16] group-hover:text-white flex items-center justify-center transition-all duration-300 border border-[#1C110D]/10">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
