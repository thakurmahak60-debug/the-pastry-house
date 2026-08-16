import React from 'react';
import { Instagram, Facebook, PinIcon as Pinterest, MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1C110D] text-[#FDFCF8] pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" className="inline-block space-y-1">
              <span className="font-serif text-2xl font-black tracking-tight uppercase text-white block">
                THE PASTRY HOUSE
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#F9E8B2] font-semibold block">
                Artisan Bakery & Pâtisserie
              </span>
            </a>
            <p className="text-xs text-[#FDFCF8]/75 font-light leading-relaxed max-w-sm">
              Beautifully baked. Made to be remembered. Handcrafted pastries, celebration cakes and artisan sourdoughs in Indore.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors"
                aria-label="Pinterest"
              >
                <Pinterest className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#F9E8B2]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FDFCF8]/80 font-medium uppercase tracking-wider">
              <li><a href="#hero" className="hover:text-[#F9E8B2] transition-colors">Home</a></li>
              <li><a href="#story" className="hover:text-[#F9E8B2] transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-[#F9E8B2] transition-colors">Menu</a></li>
              <li><a href="#cakes" className="hover:text-[#F9E8B2] transition-colors">Korean Cakes</a></li>
              <li><a href="#gallery" className="hover:text-[#F9E8B2] transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-[#F9E8B2] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Location & Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#F9E8B2]">
              Boutique Location
            </h4>
            <div className="space-y-2 text-xs text-[#FDFCF8]/80 font-light leading-relaxed">
              <p className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#F9E8B2] shrink-0 mt-0.5" />
                <span>24 Rosewood Avenue, Vijay Nagar, Indore, Madhya Pradesh 452010</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#F9E8B2] shrink-0" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#F9E8B2] shrink-0" />
                <span>hello@thepastryhouse.com</span>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#F9E8B2]">
              Opening Hours
            </h4>
            <div className="space-y-2 text-xs text-[#FDFCF8]/80 font-light">
              <p className="flex items-start space-x-2">
                <Clock className="w-3.5 h-3.5 text-[#F9E8B2] shrink-0 mt-0.5" />
                <span>
                  <strong>Mon – Sat:</strong> 8:00 AM – 9:00 PM<br />
                  <strong>Sunday:</strong> 9:00 AM – 8:00 PM
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#FDFCF8]/60 space-y-2 sm:space-y-0">
          <p>© 2026 THE PASTRY HOUSE</p>
          <div className="flex space-x-6">
            <span>SEOUL</span>
            <span>PARIS</span>
            <span>INDORE</span>
          </div>
          <p className="italic">Modern Korean Craftsmanship</p>
        </div>
      </div>
    </footer>
  );
};

