import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SIGNATURE_PRODUCTS } from '../data/products';
import { Product } from '../types';
import { Eye, ShoppingBag, Sparkles, ArrowUpRight } from 'lucide-react';

interface SignatureMenuProps {
  onSelectProduct: (product: Product) => void;
  onOrderProduct?: (product: Product) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export const SignatureMenu: React.FC<SignatureMenuProps> = ({ onSelectProduct, onOrderProduct }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Creations' },
    { id: 'cake', label: 'Celebration Cakes' },
    { id: 'pastry', label: 'Pastries & Tarts' },
    { id: 'bread', label: 'Artisan Breads' },
  ];

  const filteredProducts = activeCategory === 'all'
    ? SIGNATURE_PRODUCTS
    : SIGNATURE_PRODUCTS.filter(p => p.category === activeCategory || (activeCategory === 'pastry' && p.category === 'tart'));

  return (
    <section id="signature-collection" className="py-24 bg-[#FAF7F2] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#1C110D]/10 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white border border-[#1C110D]/10 px-4 py-1.5 rounded-full shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
                EDITORIAL SELECTION
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black tracking-tight">
              Our Signature Collection
            </h2>
            <p className="text-sm text-[#1C110D]/70 font-light max-w-xl">
              Highlighting our most beloved master pätissier recipes baked fresh every morning.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 text-xs uppercase tracking-wider font-bold transition-all duration-300 rounded-full cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#1C110D] text-white shadow-md'
                    : 'bg-white text-[#1C110D] hover:bg-[#600E16] hover:text-white border border-[#1C110D]/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Product Cards Grid */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="editorial-card group bg-white border border-[#1C110D]/10 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#600E16] hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF7F2]">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="editorial-img-zoom w-full h-full object-cover group-hover:scale-108 transition-all duration-700 ease-out"
                />
                <div className="absolute top-3 left-3 bg-[#1C110D] text-white text-[10px] font-mono tracking-widest px-3 py-1 uppercase font-bold rounded-full">
                  0{idx + 1}
                </div>
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#600E16] text-xs font-serif font-black px-3 py-1 rounded-full border border-[#1C110D]/10 shadow-xs">
                  {product.weightOptions ? `Starting from ₹${product.price.toLocaleString('en-IN')}` : `₹${product.price.toLocaleString('en-IN')}`}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-[#1C110D] group-hover:text-[#600E16] transition-colors font-bold">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#1C110D]/70 font-light leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#1C110D]/10 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="py-2.5 px-3 bg-[#FAF7F2] hover:bg-[#1C110D] text-[#1C110D] hover:text-white border border-[#1C110D]/10 text-[11px] uppercase tracking-wider font-bold rounded-xl transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>

                  <button
                    onClick={() => (onOrderProduct ? onOrderProduct(product) : onSelectProduct(product))}
                    className="py-2.5 px-3 bg-[#600E16] hover:bg-[#1C110D] text-white text-[11px] uppercase tracking-wider font-bold rounded-xl transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
