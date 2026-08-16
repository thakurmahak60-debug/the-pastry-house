import React, { useState } from 'react';
import { CustomCakeConfig } from '../types';
import { Sparkles, Check, Send, Heart, Calendar } from 'lucide-react';

interface InteractiveCakeBuilderProps {
  onCompleteOrder: (details: string) => void;
}

export const InteractiveCakeBuilder: React.FC<InteractiveCakeBuilderProps> = ({ onCompleteOrder }) => {
  const [config, setConfig] = useState<CustomCakeConfig>({
    shape: 'heart',
    color: 'dusty-pink',
    pipingStyle: 'vintage-ribbon',
    toppings: 'fresh-strawberries',
    customText: 'Happy Day',
    size: '1kg',
    occasion: 'Birthday Celebration',
    date: '2026-08-15',
  });

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Color mapping
  const colorMap = {
    'ivory': { name: 'Ivory Cream', fill: '#FFFDF9', stroke: '#E8DFC8', text: '#2C1A11' },
    'dusty-pink': { name: 'Dusty Pink', fill: '#F5D3D6', stroke: '#E8B4B8', text: '#6B1D2F' },
    'soft-lavender': { name: 'Soft Lavender', fill: '#EAE4F2', stroke: '#DCD3E5', text: '#4A121A' },
    'baby-blue': { name: 'Baby Blue', fill: '#E2ECFC', stroke: '#D0E1F9', text: '#1A365D' },
    'butter-yellow': { name: 'Butter Yellow', fill: '#FCF3D7', stroke: '#F9E8B2', text: '#3D281D' },
    'peach': { name: 'Soft Peach', fill: '#FFE8DC', stroke: '#FAD2C0', text: '#6B1D2F' },
  };

  const prices = {
    '0.5kg': 1499,
    '1kg': 1999,
    '2kg': 2999,
  };

  const totalPrice = prices[config.size];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    const summary = `Custom Korean ${config.shape.toUpperCase()} Cake (${config.size}) in ${colorMap[config.color].name} with ${config.pipingStyle} piping and "${config.customText}" lettering. Total: ₹${totalPrice}`;
    onCompleteOrder(summary);
  };

  return (
    <section id="custom-builder" className="py-24 bg-[#FFFDF9] border-b border-[#E8DFC8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold flex items-center justify-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE STUDIO</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#2C1A11] font-normal tracking-tight">
            Design Your Custom Cake
          </h2>
          <p className="text-sm text-[#3D281D]/80 font-light">
            Customize your Korean minimalist cake layer by layer with live studio preview.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Live Interactive Visual Preview Stage */}
          <div className="lg:col-span-5 sticky top-28 bg-[#FAF7F2] p-8 rounded-3xl border border-[#E8DFC8] shadow-sm space-y-6 text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold block">
              LIVE VISUAL PREVIEW
            </span>

            {/* SVG Interactive Cake Visualizer */}
            <div className="relative w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center bg-[#FFFDF9] rounded-2xl p-6 shadow-inner border border-[#E8DFC8]/60">
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
                {/* Plate */}
                <ellipse cx="100" cy="155" rx="85" ry="25" fill="#E8DFC8" opacity="0.6" />
                <ellipse cx="100" cy="153" rx="80" ry="22" fill="#FAF7F2" stroke="#D5C8B8" strokeWidth="1.5" />

                {/* Cake Shadow */}
                <ellipse cx="100" cy="142" rx="60" ry="18" fill="#2C1A11" opacity="0.12" />

                {/* Cake Shape Rendering */}
                {config.shape === 'round' && (
                  <g>
                    {/* Cake Side */}
                    <path
                      d="M 40 100 L 40 140 A 60 18 0 0 0 160 140 L 160 100 A 60 18 0 0 0 40 100 Z"
                      fill={colorMap[config.color].fill}
                      stroke={colorMap[config.color].stroke}
                      strokeWidth="2"
                    />
                    {/* Cake Top */}
                    <ellipse
                      cx="100"
                      cy="100"
                      rx="60"
                      ry="18"
                      fill={colorMap[config.color].fill}
                      stroke={colorMap[config.color].stroke}
                      strokeWidth="2"
                    />
                  </g>
                )}

                {config.shape === 'heart' && (
                  <g>
                    {/* Heart Side */}
                    <path
                      d="M 100 150 C 50 120 40 90 40 70 C 40 50 60 40 80 50 C 90 55 97 65 100 70 C 103 65 110 55 120 50 C 140 40 160 50 160 70 C 160 90 150 120 100 150 Z"
                      fill={colorMap[config.color].fill}
                      stroke={colorMap[config.color].stroke}
                      strokeWidth="2"
                    />
                  </g>
                )}

                {config.shape === 'square' && (
                  <g>
                    <rect
                      x="45"
                      y="65"
                      width="110"
                      height="80"
                      rx="8"
                      fill={colorMap[config.color].fill}
                      stroke={colorMap[config.color].stroke}
                      strokeWidth="2"
                    />
                  </g>
                )}

                {/* Piping Border Overlay */}
                {config.pipingStyle === 'vintage-ribbon' && (
                  <path
                    d="M 45 95 Q 60 105 75 95 Q 90 105 100 95 Q 115 105 130 95 Q 145 105 155 95"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeWidth="3.5"
                    strokeDasharray="4,2"
                  />
                )}
                {config.pipingStyle === 'pearl-border' && (
                  <g fill="#FFFDF9" stroke="#E8DFC8" strokeWidth="0.5">
                    <circle cx="45" cy="95" r="3" />
                    <circle cx="60" cy="98" r="3" />
                    <circle cx="75" cy="100" r="3" />
                    <circle cx="90" cy="101" r="3" />
                    <circle cx="105" cy="101" r="3" />
                    <circle cx="120" cy="100" r="3" />
                    <circle cx="135" cy="98" r="3" />
                    <circle cx="150" cy="95" r="3" />
                  </g>
                )}

                {/* Toppings Overlay */}
                {config.toppings === 'fresh-strawberries' && (
                  <g>
                    <path d="M 92 78 Q 100 68 108 78 Q 100 92 92 78 Z" fill="#6B1D2F" />
                    <path d="M 75 82 Q 82 74 88 82 Q 82 92 75 82 Z" fill="#6B1D2F" />
                    <path d="M 112 82 Q 118 74 125 82 Q 118 92 112 82 Z" fill="#6B1D2F" />
                  </g>
                )}
                {config.toppings === 'sweet-cherries' && (
                  <g>
                    <circle cx="90" cy="80" r="5.5" fill="#4A121A" />
                    <circle cx="110" cy="80" r="5.5" fill="#4A121A" />
                    <path d="M 90 80 Q 100 68 110 80" stroke="#3D281D" strokeWidth="1" fill="none" />
                  </g>
                )}

                {/* Lettering Text Overlay */}
                {config.customText && (
                  <text
                    x="100"
                    y={config.shape === 'square' ? '112' : '102'}
                    textAnchor="middle"
                    fill={colorMap[config.color].text}
                    fontSize="9"
                    fontFamily="Playfair Display, Georgia, serif"
                    fontStyle="italic"
                    fontWeight="bold"
                  >
                    {config.customText}
                  </text>
                )}
              </svg>
            </div>

            {/* Spec Summary */}
            <div className="bg-[#FFFDF9] p-4 rounded-xl border border-[#E8DFC8]/60 text-left space-y-2 text-xs">
              <div className="flex justify-between text-[#3D281D]">
                <span className="text-[#3D281D]/70">Shape & Size:</span>
                <span className="font-semibold uppercase">{config.shape} • {config.size}</span>
              </div>
              <div className="flex justify-between text-[#3D281D]">
                <span className="text-[#3D281D]/70">Palette:</span>
                <span className="font-semibold">{colorMap[config.color].name}</span>
              </div>
              <div className="flex justify-between text-[#3D281D]">
                <span className="text-[#3D281D]/70">Piping & Topping:</span>
                <span className="font-semibold capitalize">{config.pipingStyle.replace('-', ' ')}</span>
              </div>
              <div className="pt-2 border-t border-[#E8DFC8] flex justify-between items-center text-sm">
                <span className="font-serif font-semibold text-[#2C1A11]">Estimated Price:</span>
                <span className="font-serif font-bold text-[#6B1D2F] text-base">₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customizer Controls & Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] p-8 sm:p-10 rounded-3xl border border-[#E8DFC8]">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-[#6B1D2F] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl text-[#2C1A11] font-semibold">
                  Custom Cake Enquiry Received!
                </h3>
                <p className="text-xs text-[#3D281D]/80 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong>{customerName || 'Valued Guest'}</strong>! Our senior pâtissier will review your custom design and call you at <strong>{customerPhone}</strong> to finalize details.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-[#2C1A11] text-white text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#6B1D2F] transition-colors"
                >
                  Design Another Cake
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Shape */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block">
                    1. Cake Shape
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'round', label: 'Classic Round' },
                      { id: 'heart', label: 'Vintage Heart' },
                      { id: 'square', label: 'Modern Square' },
                    ].map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setConfig({ ...config, shape: s.id as any })}
                        className={`p-3 text-xs font-medium rounded-xl border transition-all ${
                          config.shape === s.id
                            ? 'bg-[#2C1A11] text-white border-[#2C1A11] shadow-xs'
                            : 'bg-[#FFFDF9] text-[#3D281D] border-[#E8DFC8] hover:bg-[#F3ECE1]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Color Palette */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block">
                    2. Frosting Palette
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {Object.entries(colorMap).map(([key, val]) => (
                      <button
                        type="button"
                        key={key}
                        onClick={() => setConfig({ ...config, color: key as any })}
                        className={`p-2.5 rounded-xl border flex items-center space-x-2.5 transition-all ${
                          config.color === key
                            ? 'bg-[#FFFDF9] border-[#6B1D2F] ring-2 ring-[#6B1D2F]/20'
                            : 'bg-[#FFFDF9] border-[#E8DFC8] hover:bg-[#F3ECE1]'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: val.fill }}
                        />
                        <span className="text-xs font-medium text-[#2C1A11] truncate">{val.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Piping & Ribbon Style */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block">
                    3. Vintage Piping & Ribbon
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'vintage-ribbon', label: 'Vintage Ribbon Ruffles' },
                      { id: 'classic-shell', label: 'Classic Shell Piping' },
                      { id: 'pearl-border', label: 'Delicate Pearl Border' },
                      { id: 'minimal-smooth', label: 'Minimal Smooth Edge' },
                    ].map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => setConfig({ ...config, pipingStyle: p.id as any })}
                        className={`p-3 text-xs font-medium rounded-xl border text-left transition-all ${
                          config.pipingStyle === p.id
                            ? 'bg-[#2C1A11] text-white border-[#2C1A11]'
                            : 'bg-[#FFFDF9] text-[#3D281D] border-[#E8DFC8] hover:bg-[#F3ECE1]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Topping Accent */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block">
                    4. Topping Accent
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'fresh-strawberries', label: 'Fresh Strawberries' },
                      { id: 'sweet-cherries', label: 'Sweet Cherries' },
                      { id: 'edible-bows', label: 'Miniature Cream Bows' },
                      { id: 'minimal-petals', label: 'Minimal Edible Petals' },
                    ].map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setConfig({ ...config, toppings: t.id as any })}
                        className={`p-3 text-xs font-medium rounded-xl border text-left transition-all ${
                          config.toppings === t.id
                            ? 'bg-[#2C1A11] text-white border-[#2C1A11]'
                            : 'bg-[#FFFDF9] text-[#3D281D] border-[#E8DFC8] hover:bg-[#F3ECE1]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Custom Lettering & Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block">
                      5. Custom Lettering Script
                    </label>
                    <input
                      type="text"
                      maxLength={24}
                      value={config.customText}
                      onChange={(e) => setConfig({ ...config, customText: e.target.value })}
                      placeholder="e.g. Happy Day / You & Me"
                      className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block">
                      6. Cake Weight
                    </label>
                    <div className="flex space-x-2">
                      {(['0.5kg', '1kg', '2kg'] as const).map((sz) => (
                        <button
                          type="button"
                          key={sz}
                          onClick={() => setConfig({ ...config, size: sz })}
                          className={`flex-1 py-3 text-xs font-semibold rounded-xl border transition-all ${
                            config.size === sz
                              ? 'bg-[#6B1D2F] text-white border-[#6B1D2F]'
                              : 'bg-[#FFFDF9] text-[#3D281D] border-[#E8DFC8]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Guest Details & Submit */}
                <div className="pt-6 border-t border-[#E8DFC8] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] text-[#3D281D]/80 font-medium block mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full px-4 py-2.5 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-[#3D281D]/80 font-medium block mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#2C1A11] text-white hover:bg-[#6B1D2F] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Custom Cake Request (₹{totalPrice.toLocaleString('en-IN')})</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
