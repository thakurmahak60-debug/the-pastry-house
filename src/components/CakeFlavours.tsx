import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

interface Flavour {
  id: string;
  name: string;
  category: string;
  description: string;
  notes: string;
  bgGradient: string;
  accentColor: string;
  colorDot: string;
  pairingNote: string;
}

const FLAVOURS: Flavour[] = [
  {
    id: 'chocolate',
    name: 'Belgian Chocolate',
    category: 'Rich & Indulgent',
    description: '70% single-origin dark chocolate ganache layered with Valrhona cocoa mousse.',
    notes: 'Bittersweet cocoa, silk texture, dark roast espresso finish.',
    bgGradient: 'from-[#2A1B15] to-[#1C110D]',
    accentColor: '#F9E8B2',
    colorDot: '#3D281D',
    pairingNote: 'Recommended with Vintage Piping & Dark Cocoa Script',
  },
  {
    id: 'vanilla',
    name: 'Tahitian Vanilla',
    category: 'Signature Classic',
    description: 'Feather-light Japanese chiffon sponge infused with natural Madagascar vanilla beans.',
    notes: 'Floral vanilla notes, cloud-like creaminess, subtle sweetness.',
    bgGradient: 'from-[#FFFDF9] to-[#F3ECE1]',
    accentColor: '#600E16',
    colorDot: '#FAF7F2',
    pairingNote: 'Perfect for Korean Strawberry & Lettering Cakes',
  },
  {
    id: 'redvelvet',
    name: 'Classic Red Velvet',
    category: 'Velvety & Tangy',
    description: 'Moist cocoa sponge with subtle buttermilk notes and slow-churned cream cheese frosting.',
    notes: 'Velvety crumb, balanced cream cheese tang, dark cocoa aroma.',
    bgGradient: 'from-[#600E16] to-[#3B080E]',
    accentColor: '#FDFCF8',
    colorDot: '#600E16',
    pairingNote: 'Pairs beautifully with Heart Shape & Lace Edges',
  },
  {
    id: 'strawberry',
    name: 'Korean Strawberry',
    category: 'Fresh & Fruity',
    description: 'Fresh Mahabaleshwar strawberries cooked into organic compote with whipped Chantilly.',
    notes: 'Sweet strawberry aroma, juicy berry bits, light cream.',
    bgGradient: 'from-[#FDF0F2] to-[#FCE4E8]',
    accentColor: '#600E16',
    colorDot: '#E8B4B8',
    pairingNote: ' Seoul’s #1 Most Requested Celebration Flavour',
  },
  {
    id: 'pistachio',
    name: 'Pistachio Praline',
    category: 'Nutty & Luxurious',
    description: 'Sicilian pistachio mousseline layered with house-made roasted pistachio crunch.',
    notes: 'Earthy toasted nuts, rich buttery finish, pinch of Fleur de Sel.',
    bgGradient: 'from-[#F2F5ED] to-[#E2E8D8]',
    accentColor: '#2D402B',
    colorDot: '#8FA382',
    pairingNote: 'Garnished with crushed pistachios & edible gold flakes',
  },
  {
    id: 'biscoff',
    name: 'Lotus Biscoff Crunch',
    category: 'Spiced Caramel',
    description: 'Speculoos cookie spread infused into whipped cream with caramelized cookie crunch.',
    notes: 'Warm cinnamon spice, deep caramel tones, crispy cookie bites.',
    bgGradient: 'from-[#F7EFE5] to-[#EBDBC8]',
    accentColor: '#6E3B19',
    colorDot: '#C2834E',
    pairingNote: 'Ideal for Birthday Celebration & Bento Cakes',
  },
  {
    id: 'cookies',
    name: 'Cookies & Cream',
    category: 'Playful & Creamy',
    description: 'Crushed dark cocoa biscuits folded into silky Madagascar vanilla buttercream.',
    notes: 'Crunchy dark cocoa, sweet cream contrast, rich vanilla background.',
    bgGradient: 'from-[#F5F5F5] to-[#E5E5E5]',
    accentColor: '#1C110D',
    colorDot: '#2C1A11',
    pairingNote: 'Popular choice for Bento & Minimalist Photo Cakes',
  },
  {
    id: 'butterscotch',
    name: 'Salted Butterscotch',
    category: 'Golden & Rich',
    description: 'Slow-cooked brown sugar caramel drip with toasted cashew pralines.',
    notes: 'Golden butterscotch, toasted nuts, savory salted caramel balance.',
    bgGradient: 'from-[#FFF8EB] to-[#F7E8CA]',
    accentColor: '#8C5212',
    colorDot: '#D49E4B',
    pairingNote: 'A nostalgic favorite crafted with an artisanal twist',
  },
];

export const CakeFlavours: React.FC = () => {
  const [selectedFlavour, setSelectedFlavour] = useState<string>(FLAVOURS[0].id);

  return (
    <section id="flavours" className="py-24 bg-[#FAF7F2] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-white border border-[#1C110D]/10 px-4 py-1.5 rounded-full shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#600E16]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
              ARTISANAL PALETTE
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl text-[#1C110D] font-black tracking-tight">
            Our Signature Cake Flavours
          </h2>

          <p className="text-base text-[#1C110D]/75 font-light leading-relaxed max-w-2xl mx-auto">
            Every layer is crafted with French AOP butter, Belgian cocoa, organic fruits, and Madagascar vanilla beans for an unmatched delicate taste.
          </p>
        </div>

        {/* Flavours Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FLAVOURS.map((flavour, idx) => {
            const isSelected = selectedFlavour === flavour.id;
            return (
              <motion.div
                key={flavour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedFlavour(flavour.id)}
                className={`group p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? 'bg-white border-[#600E16] shadow-xl ring-2 ring-[#600E16]/20'
                    : 'bg-[#FDFCF8] border-[#1C110D]/10 hover:border-[#1C110D]/30 hover:shadow-md'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#1C110D]/5 text-[#1C110D]/70">
                      {flavour.category}
                    </span>
                    <div
                      className="w-4 h-4 rounded-full border border-black/10 shadow-inner"
                      style={{ backgroundColor: flavour.colorDot }}
                    />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#1C110D]">
                      {flavour.name}
                    </h3>
                    <p className="text-xs text-[#1C110D]/70 font-light leading-relaxed mt-2">
                      {flavour.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#1C110D]/10">
                  <p className="text-[11px] font-mono text-[#600E16] font-semibold">
                    ✨ {flavour.notes}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-[#1C110D]/50 font-medium">
                    {flavour.pairingNote}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
