import React from 'react';
import { motion } from 'motion/react';
import { Star, Sparkles, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  cakeOrdered: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Ordered the Minimalist Korean Strawberry cake for my sister’s birthday. The cream was light, perfectly balanced, and not overly sweet. Everyone at the party was asking where it was from!',
    author: 'Ananya Sharma',
    location: 'Vijay Nagar, Indore',
    cakeOrdered: 'Korean Strawberry Chantilly',
    rating: 5,
  },
  {
    id: 't2',
    quote: 'Sent a custom Pinterest reference photo for a vintage heart cake and The Pastry House recreated it flawlessly! The piping work was breathtaking and the chocolate ganache tasted divine.',
    author: 'Riya Mehta',
    location: 'Saket, Indore',
    cakeOrdered: 'Custom Vintage Heart Cake',
    rating: 5,
  },
  {
    id: 't3',
    quote: 'The Bento Cake is the cutest gift ever. Perfect portion for an intimate celebration, packed in a lovely box with a tiny candle. Will definitely order again!',
    author: 'Arjun Verma',
    location: 'Palasia, Indore',
    cakeOrdered: 'Korean Bento Cake',
    rating: 5,
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#FAF7F2] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white border border-[#1C110D]/10 px-4 py-1.5 rounded-full shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
              REAL STORIES
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black tracking-tight">
            Sweet Words From Our Customers
          </h2>

          <p className="text-base text-[#1C110D]/70 font-light max-w-xl mx-auto">
            Read natural reviews from our lovely guests celebrating birthdays, anniversaries, and sweet daily moments.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-[#1C110D]/10 flex flex-col justify-between space-y-6 shadow-2xs hover:shadow-xl transition-all duration-300 relative"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-[#600E16]/20" />

                {/* Rating Stars */}
                <div className="flex space-x-1 text-[#D4AF37]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm text-[#1C110D]/85 font-serif leading-relaxed italic">
                  “{item.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#1C110D]/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#1C110D]">
                    {item.author}
                  </h4>
                  <span className="text-[11px] text-[#1C110D]/50 font-light block mt-0.5">
                    {item.location}
                  </span>
                </div>

                <span className="text-[10px] uppercase tracking-widest text-[#600E16] font-bold bg-[#FAF7F2] px-3 py-1 rounded-full border border-[#1C110D]/10">
                  {item.cakeOrdered}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
