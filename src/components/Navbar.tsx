import React, { useState, useEffect } from 'react';
import { Coffee, Phone, MessageSquare, Menu, X, MapPin, Edit3, ShoppingBag } from 'lucide-react';
import { BusinessInfo } from '../types';
import { SoundAmbiance } from './SoundAmbiance';

interface NavbarProps {
  businessInfo: BusinessInfo;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCMS: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  businessInfo,
  cartCount,
  onOpenCart,
  onOpenCMS,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'Cakes', href: '#cakes' },
    { label: 'Coffee', href: '#coffee' },
    { label: 'Atmosphere', href: '#atmosphere' },
    { label: 'Story', href: '#story' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Visit Us', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#231710]/95 backdrop-blur-md text-[#FAF7F2] py-3.5 shadow-xl border-b border-[#3D291D]'
            : 'bg-gradient-to-b from-[#1C120D]/90 via-[#1C120D]/60 to-transparent text-[#FAF7F2] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a
              href="#"
              id="nav-logo"
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-[#8D5B38] text-white flex items-center justify-center shadow-md transition-transform group-hover:scale-105 border border-[#B3805B]/30">
                <Coffee className="w-5 h-5 text-[#FAF7F2]" />
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#FAF7F2] group-hover:text-[#E8BD94] transition-colors leading-none">
                  House of Coffee
                </span>
                <span className="block text-[10px] sm:text-xs tracking-wider text-[#C4A992] uppercase mt-1">
                  Kigali City Market • Rwanda
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#EADBCE]">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover:text-white transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#E8BD94] hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <SoundAmbiance />

              {/* Order / Cart Tray */}
              <button
                id="btn-nav-cart"
                onClick={onOpenCart}
                className="relative p-2 sm:px-3 sm:py-1.5 rounded-full bg-[#3D291D]/80 hover:bg-[#523827] text-[#FAF7F2] border border-[#6B4B35]/40 transition-all flex items-center gap-1.5 text-xs font-medium"
                title="View WhatsApp Order Sheet"
              >
                <ShoppingBag className="w-4 h-4 text-[#E6A055]" />
                <span className="hidden sm:inline">Order Sheet</span>
                {cartCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#E6A055] text-[#241A14] font-bold text-[11px] flex items-center justify-center shadow">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* WhatsApp Quick Link */}
              <a
                id="btn-nav-whatsapp"
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-semibold text-xs transition-all shadow hover:shadow-md transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp Order</span>
              </a>

              {/* Call Direct Link */}
              <a
                id="btn-nav-call"
                href={`tel:${businessInfo.phoneRaw}`}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-medium text-xs transition-all shadow"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+250 788 306 997</span>
              </a>

              {/* Editable Info / CMS Preview Toggle */}
              <button
                id="btn-nav-cms"
                onClick={onOpenCMS}
                title="Edit Hours & Notices (Staff / Manager Mode)"
                className="p-2 rounded-full text-[#C4A992] hover:text-white hover:bg-[#3D291D] transition-colors"
              >
                <Edit3 className="w-4 h-4" />
              </button>

              {/* Mobile Menu Button */}
              <button
                id="btn-nav-mobile-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-[#FAF7F2] hover:bg-[#3D291D] focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-50 bg-[#1A100B]/95 backdrop-blur-xl lg:hidden flex flex-col pt-20 px-6 pb-8 overflow-y-auto animate-in fade-in"
        >
          <div className="flex justify-between items-center pb-6 border-b border-[#3D291D]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#8D5B38] text-white flex items-center justify-center">
                <Coffee className="w-4 h-4" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white">House of Coffee</span>
                <span className="block text-xs text-[#C4A992]">Kigali City Market</span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full bg-[#3D291D] text-white"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 py-6 text-lg font-medium text-[#EADBCE]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-[#3D291D] hover:text-white transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#8D5B38]">→</span>
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-[#3D291D] space-y-3">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-[#111B21] font-bold text-sm shadow"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              Order on WhatsApp
            </a>
            <a
              href={`tel:${businessInfo.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#8D5B38] text-white font-medium text-sm shadow"
            >
              <Phone className="w-4 h-4" />
              Call +250 788 306 997
            </a>
            <a
              href={businessInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#2D1E16] text-[#EADBCE] font-medium text-xs border border-[#4D3526]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E6A055]" />
              Get Directions to Kigali City Market
            </a>
          </div>
        </div>
      )}
    </>
  );
};
