import React from 'react';
import { Coffee, Cake, UtensilsCrossed, Wind, Sparkles, MapPin } from 'lucide-react';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

export const BrandIntro: React.FC = () => {
  const highlights = [
    {
      icon: Coffee,
      title: 'Crafted Coffee & Drinks',
      description: 'Bold espresso, silky lattes, spiced African teas, and freshly prepared cold beverages to power your day.',
      tag: 'Morning to Evening',
    },
    {
      icon: Cake,
      title: 'Celebrated Cakes',
      description: 'Loved by customers for freshly baked slices, bespoke birthday creations, and sweet moments worth celebrating.',
      tag: 'Customer Highlight',
    },
    {
      icon: UtensilsCrossed,
      title: 'Snacks & Fast Food',
      description: 'From warm toasted sandwiches and crispy samosas to satisfying fast food plates right in Kigali City Market.',
      tag: 'Fresh & Quick',
    },
    {
      icon: Wind,
      title: 'A Relaxed Oasis',
      description: 'A calm, quiet atmosphere where you can pause from the vibrant street rush, catch up with friends, or work peacefully.',
      tag: 'Cozy Atmosphere',
    },
  ];

  return (
    <section id="intro" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#261B14] relative overflow-hidden">
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F3ECE2] rounded-full filter blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#EFE6DC] rounded-full filter blur-3xl opacity-50 -ml-20 -mb-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DC] text-[#7A4E30] text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3 h-3 text-[#B3805B]" />
            <span>Kigali City Market Destination</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-6 leading-tight">
            Your Kigali Coffee Stop
          </h2>

          <p className="text-base sm:text-lg text-[#5A4537] leading-relaxed font-normal">
            Located on <strong className="text-[#261B14] font-semibold">KN 2 St inside Kigali City Market</strong>, House of Coffee is a welcoming haven designed for everyone who appreciates genuine hospitality, satisfying food, delicious cakes, and the comforting ritual of a fresh cup.
          </p>
        </div>

        {/* Featured Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Large Visual Card */}
          <div className="lg:col-span-7 relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E5DACD] bg-[#2D1F17]">
              <img
                src={ASSET_IMAGES.atmosphere}
                alt="House of Coffee warm ambiance in Kigali"
                className="w-full h-[360px] sm:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C120D] via-transparent to-black/20" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E6A055] tracking-wider uppercase mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>3334+6R4, Market, KN 2 St</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-2 text-white">
                  A Welcoming Space for Kigali Moments
                </h3>
                <p className="text-sm text-[#E0D1C5] max-w-lg">
                  Whether you are rushing through your morning or enjoying an unhurried afternoon break, our doors open early at ~6:30 AM to greet you with warmth.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-[#EBE1D5] shadow-sm hover:shadow-md transition-all hover:border-[#D1BCA9] group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F4EDE5] text-[#8D5B38] flex items-center justify-center group-hover:bg-[#8D5B38] group-hover:text-white transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#8D5B38] bg-[#F7F1EB] px-2.5 py-0.5 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#261B14] mb-1.5 group-hover:text-[#8D5B38] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B5546] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
