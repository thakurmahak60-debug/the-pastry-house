import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/products';
import { GalleryItem } from '../types';
import { Maximize2, X } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Moments' },
    { id: 'korean-cakes', label: 'Korean Cakes' },
    { id: 'pastries', label: 'Artisan Pastries' },
    { id: 'cafe', label: 'Café & Kitchen' },
    { id: 'packaging', label: 'Bespoke Packaging' },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[#FAF7F2] border-b border-[#E8DFC8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#E8DFC8]">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold">
              EDITORIAL PORTFOLIO
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#2C1A11] font-normal tracking-tight">
              Visual Gallery
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-medium rounded-full transition-all duration-300 ${
                  activeFilter === tab.id
                    ? 'bg-[#2C1A11] text-[#FAF7F2] shadow-sm'
                    : 'bg-[#FFFDF9] text-[#3D281D] hover:bg-[#F3ECE1] border border-[#E8DFC8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric / Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="editorial-card group relative bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#E8DFC8] cursor-pointer aspect-[4/3] shadow-xs"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="editorial-img-zoom w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A11]/80 via-[#2C1A11]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F9E8B2] font-semibold">
                    {item.category.replace('-', ' ')}
                  </span>
                  <Maximize2 className="w-4 h-4 text-white/80" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FAF7F2]/80 font-light mt-0.5 line-clamp-1">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="relative max-w-4xl w-full bg-[#FFFDF9] rounded-3xl overflow-hidden border border-[#E8DFC8] shadow-2xl flex flex-col md:flex-row">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-[#2C1A11]/80 text-white hover:bg-[#6B1D2F] rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:w-3/5 bg-black/10 aspect-[4/3] md:aspect-auto overflow-hidden">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:w-2/5 p-8 flex flex-col justify-center space-y-4 text-[#2C1A11]">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold">
                THE PASTRY HOUSE GALLERY
              </span>
              <h3 className="font-serif text-2xl font-normal">
                {selectedItem.title}
              </h3>
              <div className="w-8 h-0.5 bg-[#6B1D2F]" />
              <p className="text-xs text-[#3D281D]/80 font-light leading-relaxed">
                {selectedItem.caption}
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-6 py-2.5 bg-[#2C1A11] text-white text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#6B1D2F] transition-colors"
                >
                  Close Lightbox
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
