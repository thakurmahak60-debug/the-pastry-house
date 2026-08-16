import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

export const LocationMap: React.FC = () => {
  return (
    <section id="location" className="py-24 bg-[#FAF7F2] border-b border-[#E8DFC8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold block">
            INDORE BOUTIQUE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#2C1A11] font-normal tracking-tight">
            Visit The Pastry House
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Details (Left) */}
          <div className="lg:col-span-5 bg-[#FFFDF9] p-8 sm:p-10 rounded-3xl border border-[#E8DFC8] space-y-8 shadow-xs">
            {/* Address */}
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center text-[#6B1D2F] shrink-0 mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-[#2C1A11]">
                  Location Address
                </h3>
                <p className="text-sm text-[#3D281D] font-medium">
                  24 Rosewood Avenue, Vijay Nagar
                </p>
                <p className="text-xs text-[#3D281D]/75">
                  Indore, Madhya Pradesh 452010, India
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center text-[#6B1D2F] shrink-0 mt-1">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-[#2C1A11]">
                  Opening Hours
                </h3>
                <div className="text-xs text-[#3D281D] space-y-0.5">
                  <p><span className="font-semibold text-[#2C1A11]">Mon – Sat:</span> 8:00 AM – 9:00 PM</p>
                  <p><span className="font-semibold text-[#2C1A11]">Sunday:</span> 9:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center text-[#6B1D2F] shrink-0 mt-1">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-[#2C1A11]">
                  Direct Telephone & Email
                </h3>
                <p className="text-xs text-[#3D281D] font-medium">+91 98765 43210</p>
                <p className="text-xs text-[#6B1D2F] font-medium">hello@thepastryhouse.com</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DFC8]/60">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-[#2C1A11] text-white hover:bg-[#6B1D2F] text-xs uppercase tracking-widest font-semibold rounded-full transition-colors flex items-center justify-center space-x-2 shadow-xs"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions via Google Maps</span>
              </a>
            </div>
          </div>

          {/* Tasteful Static Map Visualization (Right) - Warm Espresso & Cream aesthetic */}
          <div className="lg:col-span-7 bg-[#FFFDF9] rounded-3xl overflow-hidden border border-[#E8DFC8] shadow-xs relative aspect-[16/11] flex flex-col justify-between p-6">
            <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full bg-[#FAF7F2]">
              {/* Map Grid Roads */}
              <path d="M 0 100 L 600 100" stroke="#E8DFC8" strokeWidth="18" fill="none" />
              <path d="M 0 260 L 600 260" stroke="#E8DFC8" strokeWidth="24" fill="none" />
              <path d="M 180 0 L 180 400" stroke="#E8DFC8" strokeWidth="20" fill="none" />
              <path d="M 420 0 L 420 400" stroke="#E8DFC8" strokeWidth="16" fill="none" />

              {/* Secondary avenues */}
              <path d="M 0 180 L 600 180" stroke="#F3ECE1" strokeWidth="8" fill="none" />
              <path d="M 300 0 L 300 400" stroke="#F3ECE1" strokeWidth="10" fill="none" />

              {/* Vijay Nagar Landmark Blocks */}
              <rect x="200" y="120" width="90" height="50" rx="6" fill="#FFFDF9" stroke="#E8DFC8" />
              <text x="245" y="148" textAnchor="middle" fill="#3D281D" fontSize="10" fontFamily="sans-serif">Vijay Nagar Park</text>

              <rect x="320" y="120" width="80" height="50" rx="6" fill="#FFFDF9" stroke="#E8DFC8" />
              <text x="360" y="148" textAnchor="middle" fill="#3D281D" fontSize="10" fontFamily="sans-serif">Rosewood Ave</text>

              {/* Bakery Pin Pinpoint */}
              <g transform="translate(300, 260)">
                <circle cx="0" cy="0" r="28" fill="#6B1D2F" opacity="0.15" />
                <circle cx="0" cy="0" r="18" fill="#6B1D2F" />
                <circle cx="0" cy="0" r="6" fill="#FFFDF9" />
              </g>
            </svg>

            {/* Map Overlay Badge */}
            <div className="relative z-10 bg-[#FFFDF9]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E8DFC8] max-w-xs shadow-md space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#6B1D2F] font-bold block">
                FLAGSHIP STORE
              </span>
              <h4 className="font-serif text-base font-semibold text-[#2C1A11]">The Pastry House</h4>
              <p className="text-xs text-[#3D281D]/80">24 Rosewood Avenue, Vijay Nagar, Indore</p>
            </div>

            <div className="relative z-10 bg-[#2C1A11] text-[#FAF7F2] px-4 py-2 rounded-full text-[11px] font-medium self-end shadow-md">
              📍 Heart of Vijay Nagar, Indore
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
