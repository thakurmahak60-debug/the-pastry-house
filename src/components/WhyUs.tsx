import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Award, Clock } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      icon: Clock,
      title: 'Freshly Baked',
      description: 'Baked fresh to order every single morning using zero artificial preservatives.',
    },
    {
      icon: Heart,
      title: 'Handcrafted Designs',
      description: 'Custom Korean minimalist, vintage lace piping & personalized lettering.',
    },
    {
      icon: Award,
      title: 'Premium Ingredients',
      description: 'French Normandy butter, Valrhona 70% dark cocoa & fresh organic strawberries.',
    },
    {
      icon: Sparkles,
      title: 'Made to Order',
      description: 'Hand-delivered with custom cake boxes, candles & personalized message notes.',
    },
  ];

  return (
    <section className="py-20 bg-[#FAF7F2] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-[#1C110D]/10 space-y-4 hover:border-[#600E16] shadow-2xs hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#1C110D]/10 flex items-center justify-center text-[#600E16]">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1C110D]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1C110D]/70 font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
