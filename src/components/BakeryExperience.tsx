import React from 'react';

export const BakeryExperience: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#FFFDF9] border-b border-[#E8DFC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#6B1D2F] font-semibold block">
            BOUTIQUE BAKERY EXPERIENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#2C1A11] font-normal tracking-tight">
            More Than a Bakery. A Place to Indulge.
          </h2>
          <p className="text-sm sm:text-base text-[#3D281D]/80 font-light leading-relaxed max-w-xl mx-auto">
            Step inside The Pastry House for the aroma of fresh baking, beautiful pastries and little moments worth slowing down for.
          </p>
        </div>

        {/* Asymmetric Imagery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Main Large Interior View */}
          <div className="md:col-span-7 relative group rounded-3xl overflow-hidden border border-[#E8DFC8] shadow-lg aspect-[16/10]">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
              alt="Korean inspired minimal bakery café interior"
              referrerPolicy="no-referrer"
              className="editorial-img-zoom w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A11]/70 via-transparent to-transparent p-8 flex flex-col justify-end text-white">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#F9E8B2] font-semibold">
                BOUTIQUE ATMOSPHERE
              </span>
              <p className="font-serif text-xl sm:text-2xl font-normal text-white">
                Warm textured plaster walls, light oak counters & soft amber ambient lighting.
              </p>
            </div>
          </div>

          {/* Right Side Stacked Detail Shots */}
          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-6">
            <div className="relative group rounded-2xl overflow-hidden border border-[#E8DFC8] aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
                alt="Artisan espresso coffee pairing"
                referrerPolicy="no-referrer"
                className="editorial-img-zoom w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors p-4 flex items-end">
                <span className="text-xs text-white font-medium font-serif italic">Artisan Espresso Rituals</span>
              </div>
            </div>

            <div className="relative group rounded-2xl overflow-hidden border border-[#E8DFC8] aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop"
                alt="Pastry chef decorating cake"
                referrerPolicy="no-referrer"
                className="editorial-img-zoom w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors p-4 flex items-end">
                <span className="text-xs text-white font-medium font-serif italic">Hand-Piped Precision</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
