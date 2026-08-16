import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Eye, X, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  price: number;
  badge?: string;
  aspectRatio: string; // e.g. 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-square'
}

const KOREAN_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'kc1',
    title: 'Minimal White Strawberry Chantilly',
    category: 'Minimalist White',
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1000&auto=format&fit=crop',
    description: 'Silk vanilla Chantilly cream frosting crowned with fresh sweet strawberries.',
    price: 1699,
    badge: 'Seoul Classic',
    aspectRatio: 'aspect-[3/4]',
  },
  {
    id: 'kc2',
    title: 'Dusty Pink Vintage Heart Cake',
    category: 'Vintage Piping',
    imageUrl: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1000&auto=format&fit=crop',
    description: 'Victorian lace shell piping wrapped in soft dusty pink buttercream.',
    price: 1499,
    badge: 'Popular Gift',
    aspectRatio: 'aspect-[4/5]',
  },
  {
    id: 'kc3',
    title: 'Handwritten Lettering Cake',
    category: 'Lettering',
    imageUrl: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1000&auto=format&fit=crop',
    description: 'Smooth cream frosting with delicate custom handwritten chocolate script.',
    price: 1399,
    badge: 'Custom Script',
    aspectRatio: 'aspect-[3/4]',
  },
  {
    id: 'kc4',
    title: 'Wild Berry Chiffon Tower',
    category: 'Floral & Berries',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1000&auto=format&fit=crop',
    description: 'Tall minimalist chiffon cake layered with wild blueberry & raspberry compote.',
    price: 1799,
    aspectRatio: 'aspect-[4/5]',
  },
  {
    id: 'kc5',
    title: 'Matte Chocolate Cream Dollop',
    category: 'Minimalist Dark',
    imageUrl: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=1000&auto=format&fit=crop',
    description: 'Matte Valrhona dark chocolate cake with a singular vanilla cream dollop.',
    price: 1599,
    aspectRatio: 'aspect-[3/4]',
  },
  {
    id: 'kc6',
    title: 'Pastel Ombre Birthday Cake',
    category: 'Pastel Shades',
    imageUrl: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=1000&auto=format&fit=crop',
    description: 'Soft butter yellow and baby blue ombre frosting with top cream pearls.',
    price: 1499,
    aspectRatio: 'aspect-[4/5]',
  },
  {
    id: 'kc7',
    title: 'Vintage Champagne Ribbon Cake',
    category: 'Ribbons & Ruffles',
    imageUrl: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1000&auto=format&fit=crop',
    description: 'Hand-piped cream ribbons, tiny sugar pearls, and ruffle buttercream borders.',
    price: 1699,
    badge: 'Wedding & Bridal',
    aspectRatio: 'aspect-[3/4]',
  },
  {
    id: 'kc8',
    title: 'Bespoke Edible Photo Frame Cake',
    category: 'Custom Frame',
    imageUrl: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=1000&auto=format&fit=crop',
    description: 'Personalized edible print framed with vintage shell piping & fresh blossoms.',
    price: 1899,
    aspectRatio: 'aspect-[4/5]',
  },
];

interface KoreanCakeCollectionProps {
  onSelectCake: (cake: Product) => void;
  onCreateCustomCake: () => void;
}

export const KoreanCakeCollection: React.FC<KoreanCakeCollectionProps> = ({
  onSelectCake,
  onCreateCustomCake,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filterCategories = [
    'All',
    'Minimalist White',
    'Vintage Piping',
    'Lettering',
    'Pastel Shades',
    'Ribbons & Ruffles',
  ];

  const filteredItems = activeFilter === 'All'
    ? KOREAN_GALLERY_ITEMS
    : KOREAN_GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const activeItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  const handleNextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="korean-gallery" className="py-24 bg-[#FDFCF8] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-[#1C110D]/10 px-4 py-1.5 rounded-full shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
              SEOUL BOUTIQUE LOOKBOOK
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black tracking-tight">
            Korean-Inspired Cakes
          </h2>

          <p className="text-base text-[#1C110D]/70 font-light leading-relaxed max-w-2xl mx-auto">
            Clean white cream palettes, vintage ribbon borders, soft pastel swirls, and delicate handwritten lettering inspired by Seoul’s iconic cake boutiques.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 text-xs uppercase tracking-wider font-bold rounded-full transition-all duration-300 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#1C110D] text-white shadow-md'
                  : 'bg-[#FAF7F2] text-[#1C110D] hover:bg-[#600E16] hover:text-white border border-[#1C110D]/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry / Asymmetric Image Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setActiveLightboxIndex(idx)}
              className="group relative rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#1C110D]/10 shadow-2xs hover:shadow-xl transition-all duration-300 break-inside-avoid cursor-pointer"
            >
              <div className={`relative w-full ${item.aspectRatio} overflow-hidden`}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C110D]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#F9E8B2]">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold mt-1 text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/80 font-light line-clamp-2 mt-1">
                    {item.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold pt-2 border-t border-white/20">
                    <span>Starting ₹{item.price.toLocaleString('en-IN')}</span>
                    <span className="flex items-center space-x-1 text-[#F9E8B2]">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Zoom View</span>
                    </span>
                  </div>
                </div>

                {item.badge && (
                  <span className="absolute top-3 left-3 bg-[#600E16] text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-md">
                    {item.badge}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#1C110D]/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightboxIndex(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Nav */}
              <button
                onClick={handlePrevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNextLightbox}
                className="absolute right-16 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors cursor-pointer md:hidden"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Lightbox Image Left */}
              <div className="md:col-span-7 bg-[#FAF7F2] aspect-square relative overflow-hidden">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Lightbox Details Right */}
              <div className="md:col-span-5 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-1.5 bg-[#FAF7F2] border border-[#1C110D]/10 px-3 py-1 rounded-full text-xs font-bold text-[#600E16]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{activeItem.category}</span>
                  </div>

                  <h3 className="font-serif text-3xl font-bold text-[#1C110D]">
                    {activeItem.title}
                  </h3>

                  <p className="text-sm text-[#1C110D]/75 font-light leading-relaxed">
                    {activeItem.description}
                  </p>

                  <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#1C110D]/10 space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#1C110D]/50 font-bold block">
                      PRICE ESTIMATE
                    </span>
                    <span className="font-serif text-2xl font-black text-[#600E16]">
                      ₹{activeItem.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#1C110D]/10">
                  <button
                    onClick={() => {
                      const cakeProduct: Product = {
                        id: activeItem.id,
                        name: activeItem.title,
                        category: 'korean-cake',
                        price: activeItem.price,
                        description: activeItem.description,
                        imageUrl: activeItem.imageUrl,
                        isKoreanCake: true,
                        weightOptions: ['0.5kg', '1kg', '2kg'],
                      };
                      setActiveLightboxIndex(null);
                      onSelectCake(cakeProduct);
                    }}
                    className="w-full py-4 bg-[#600E16] text-white hover:bg-[#1C110D] text-xs uppercase tracking-widest font-bold rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Request This Cake</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveLightboxIndex(null);
                      onCreateCustomCake();
                    }}
                    className="w-full py-3 bg-white hover:bg-[#FAF7F2] text-[#1C110D] border border-[#1C110D] text-xs uppercase tracking-widest font-bold rounded-xl transition-all flex items-center justify-center cursor-pointer"
                  >
                    Customize Design
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
