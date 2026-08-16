import React from 'react';

export const BrandStatement: React.FC = () => {
  return (
    <section id="statement" className="py-24 sm:py-32 bg-[#FDFCF8] border-b border-[#1C110D]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Label */}
        <span className="text-[11px] uppercase tracking-[0.4em] text-[#600E16] font-bold block">
          THE PASTRY HOUSE
        </span>

        {/* Heading */}
        <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black tracking-tight leading-none">
          A little sweetness, <span className="italic font-normal">made beautifully.</span>
        </h2>

        {/* Decorative Divider */}
        <div className="w-16 h-1 bg-[#600E16] mx-auto my-6" />

        {/* Supporting Quote */}
        <blockquote className="text-lg sm:text-2xl text-[#1C110D]/90 font-light italic leading-relaxed max-w-2xl mx-auto">
          “At The Pastry House, every creation begins with carefully selected ingredients, time-honoured techniques and a passion for turning everyday moments into something memorable.”
        </blockquote>
      </div>
    </section>
  );
};

