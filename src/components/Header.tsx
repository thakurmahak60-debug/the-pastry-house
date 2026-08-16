import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  onOrderClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Our Cakes', href: '#cakes' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#story' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#1C110D]/10'
          : 'bg-gradient-to-b from-[#1C110D]/50 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex flex-col group">
          <span
            className={`font-serif text-xl sm:text-2xl font-black tracking-tight uppercase leading-none transition-colors ${
              isScrolled ? 'text-[#1C110D] group-hover:text-[#600E16]' : 'text-white group-hover:text-[#F9E8B2]'
            }`}
          >
            THE PASTRY HOUSE
          </span>
          <span
            className={`text-[10px] tracking-[0.3em] uppercase font-semibold mt-0.5 ${
              isScrolled ? 'text-[#1C110D]/60' : 'text-[#FDFCF8]/80'
            }`}
          >
            Artisan Bakery & Pâtisserie
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-10 text-[11px] font-semibold uppercase tracking-widest">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`transition-colors py-1 border-b-2 ${
                isScrolled
                  ? 'text-[#1C110D] hover:text-[#600E16] border-transparent hover:border-[#600E16]'
                  : 'text-white/90 hover:text-white border-transparent hover:border-white'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={onOrderClick}
            className={`px-6 py-3 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-sm ${
              isScrolled
                ? 'bg-[#1C110D] text-white hover:bg-[#600E16]'
                : 'bg-white text-[#1C110D] hover:bg-[#600E16] hover:text-white'
            }`}
          >
            Order Now
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 transition-colors ${
              isScrolled ? 'text-[#1C110D]' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FDFCF8] text-[#1C110D] border-b border-[#1C110D]/10 px-6 py-8 shadow-2xl animate-fade-in">
          <div className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-serif font-bold text-[#1C110D] hover:text-[#600E16] transition-colors py-1 border-b border-[#1C110D]/10"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOrderClick();
                }}
                className="w-full py-4 bg-[#1C110D] text-white text-center text-xs uppercase tracking-widest font-bold hover:bg-[#600E16] transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

