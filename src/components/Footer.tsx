import React from 'react';
import { Coffee, MapPin, Phone, MessageSquare, Star, ArrowUp } from 'lucide-react';
import { BusinessInfo } from '../types';

interface FooterProps {
  businessInfo: BusinessInfo;
}

export const Footer: React.FC<FooterProps> = ({ businessInfo }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#170E08] text-[#FAF7F2] pt-16 pb-24 lg:pb-16 border-t border-[#2E1E14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2C1B10]">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#8D5B38] text-white flex items-center justify-center shadow">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-white tracking-tight">
                  House of Coffee
                </span>
                <span className="block text-xs text-[#C4A992]">
                  Kigali City Market • Rwanda
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#BFAEA0] max-w-sm leading-relaxed">
              Coffee • Cakes • Food • Good Moments. A welcoming coffee store and culinary stop crafted for the vibrant rhythm of Kigali.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#26170E] border border-[#3E2819] text-xs text-[#E6A055]">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-white">{businessInfo.rating.toFixed(1)} / 5</span>
              <span className="text-[#8D6B53]">({businessInfo.reviewCount} Google Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#C4A992]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">Menu Selection</a>
              </li>
              <li>
                <a href="#cakes" className="hover:text-white transition-colors">Celebration Cakes</a>
              </li>
              <li>
                <a href="#coffee" className="hover:text-white transition-colors">The Coffee Experience</a>
              </li>
              <li>
                <a href="#story" className="hover:text-white transition-colors">From Coffee to Cake Story</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Photo Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">Customer Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Location & Opening Hours</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Location & Verified Channels */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">
              Verified Information
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#C4A992]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E6A055] shrink-0 mt-0.5" />
                <span>
                  3334+6R4, Market, KN 2 St, Kigali, Rwanda<br />
                  <strong className="text-white font-medium">Kigali City Market</strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E6A055] shrink-0" />
                <a href={`tel:${businessInfo.phoneRaw}`} className="text-white hover:text-[#E8BD94] font-medium">
                  {businessInfo.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a href={businessInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:underline font-semibold">
                  WhatsApp: +250 788 306 997
                </a>
              </div>
            </div>

            {/* Social channels placeholder */}
            <div className="pt-2">
              <span className="text-[11px] text-[#8D6B53] block mb-2">
                Official social media links will be connected upon verification.
              </span>
              <div className="flex gap-2">
                {['Instagram', 'Facebook', 'TikTok', 'WhatsApp'].map((platform) => (
                  <span
                    key={platform}
                    className="px-2.5 py-1 rounded-md bg-[#24160E] text-[10px] text-[#A69080] border border-[#3A2416]"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8D6B53] gap-4">
          <p>© 2026 House of Coffee. All rights reserved. Kigali City Market, Rwanda.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-[#C4A992] hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
