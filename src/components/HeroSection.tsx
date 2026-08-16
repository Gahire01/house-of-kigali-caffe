import React from 'react';
import { Star, MapPin, Phone, MessageSquare, ArrowDown, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { BusinessInfo } from '../types';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

interface HeroSectionProps {
  businessInfo: BusinessInfo;
  onOpenOrderModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  businessInfo,
  onOpenOrderModal,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-[#1A100B] text-[#FAF7F2] pt-24 pb-16 overflow-hidden"
    >
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSET_IMAGES.hero}
          alt="House of Coffee Kigali ambiance with freshly brewed latte and pastry"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.45] contrast-[1.1] transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A100B] via-[#1A100B]/50 to-[#1A100B]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#1A100B]/30 to-[#1A100B]" />
      </div>

      {/* Atmospheric Steam Elements */}
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 pointer-events-none z-10 opacity-70">
        <div className="relative w-24 h-32 flex justify-center items-end">
          <span className="absolute w-2 h-14 bg-white/20 blur-md rounded-full steam-1" />
          <span className="absolute w-3 h-18 bg-amber-100/15 blur-md rounded-full steam-2 left-8" />
          <span className="absolute w-2.5 h-16 bg-white/15 blur-md rounded-full steam-3 -left-6" />
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Location & Trust Badge */}
        <div
          id="hero-trust-badge"
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#2E1E16]/80 backdrop-blur-md border border-[#63432F]/50 text-[#EADBCE] text-xs sm:text-sm font-medium mb-6 shadow-lg animate-in fade-in slide-in-from-top-4 duration-700"
        >
          <div className="flex items-center gap-1 text-[#E6A055]">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-white">{businessInfo.rating.toFixed(1)}</span>
          </div>
          <span className="text-[#8D6B53]">•</span>
          <span>{businessInfo.reviewCount} Google Reviews</span>
          <span className="text-[#8D6B53]">•</span>
          <span className="flex items-center gap-1 text-[#C4A992]">
            <MapPin className="w-3 h-3 text-[#E6A055]" />
            {businessInfo.locatedIn}, Kigali
          </span>
        </div>

        {/* Main Headline */}
        <h1
          id="hero-headline"
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.1] sm:leading-[1.12] mb-6"
        >
          Good Coffee. Good Food.{' '}
          <span className="italic font-normal text-[#E8BD94] block sm:inline">
            Good Moments.
          </span>
        </h1>

        {/* Supporting Narrative */}
        <p
          id="hero-subtext"
          className="text-base sm:text-xl text-[#DFD0C4] max-w-2xl mx-auto font-light leading-relaxed mb-8 sm:mb-10 text-balance"
        >
          Discover <strong className="text-white font-medium">House of Coffee</strong> in the heart of Kigali — a welcoming place for great coffee, delicious bites, celebration cakes, and moments worth staying for.
        </p>

        {/* Primary & Secondary Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md sm:max-w-none mb-10">
          <a
            id="hero-cta-menu"
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#8D5B38] hover:bg-[#A66C44] text-white font-semibold text-sm sm:text-base shadow-xl transition-all transform hover:-translate-y-0.5 hover:shadow-2xl"
          >
            <span>Explore the Menu</span>
            <ChevronRight className="w-4 h-4" />
          </a>

          <a
            id="hero-cta-visit"
            href="#location"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#2A1C14]/80 hover:bg-[#3D291D] text-[#FAF7F2] border border-[#63432F]/60 font-medium text-sm sm:text-base backdrop-blur-md transition-all hover:border-[#8D5B38]"
          >
            <MapPin className="w-4 h-4 text-[#E6A055]" />
            <span>Visit House of Coffee</span>
          </a>

          <button
            id="hero-cta-order"
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-bold text-sm sm:text-base shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Order on WhatsApp</span>
          </button>
        </div>

        {/* Quick Verified Actions Strip */}
        <div
          id="hero-quick-actions"
          className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 p-3 rounded-2xl bg-[#231710]/80 backdrop-blur-md border border-[#422C20]/70 shadow-2xl text-left"
        >
          <a
            href="#menu"
            className="p-3 rounded-xl hover:bg-[#342217] transition-colors flex flex-col group"
          >
            <span className="text-[11px] font-medium text-[#C4A992] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#E6A055]" />
              Selection
            </span>
            <span className="font-serif font-bold text-sm text-white group-hover:text-[#E8BD94] transition-colors">
              View Menu
            </span>
          </a>

          <a
            href={`tel:${businessInfo.phoneRaw}`}
            className="p-3 rounded-xl hover:bg-[#342217] transition-colors flex flex-col group"
          >
            <span className="text-[11px] font-medium text-[#C4A992] flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#25D366]" />
              Direct Call
            </span>
            <span className="font-serif font-bold text-sm text-white group-hover:text-[#E8BD94] transition-colors truncate">
              {businessInfo.phone}
            </span>
          </a>

          <a
            href={businessInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl hover:bg-[#342217] transition-colors flex flex-col group"
          >
            <span className="text-[11px] font-medium text-[#C4A992] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#E6A055]" />
              Google Maps
            </span>
            <span className="font-serif font-bold text-sm text-white group-hover:text-[#E8BD94] transition-colors">
              Get Directions
            </span>
          </a>

          <a
            href={businessInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl hover:bg-[#342217] transition-colors flex flex-col group"
          >
            <span className="text-[11px] font-medium text-[#C4A992] flex items-center gap-1">
              <MessageSquare className="w-3 h-3 text-[#25D366]" />
              Delivery / Pickup
            </span>
            <span className="font-serif font-bold text-sm text-white group-hover:text-[#E8BD94] transition-colors">
              Order via WhatsApp
            </span>
          </a>
        </div>

        {/* Services Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#C4A992]">
          {businessInfo.services.map((service) => (
            <div key={service} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E6A055]" />
              <span>{service}</span>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#intro"
          className="mt-8 text-[#C4A992] hover:text-white transition-colors flex flex-col items-center gap-1 text-xs"
          aria-label="Scroll to discover House of Coffee"
        >
          <span className="tracking-widest uppercase text-[10px]">Discover</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#E6A055]" />
        </a>

      </div>
    </section>
  );
};
