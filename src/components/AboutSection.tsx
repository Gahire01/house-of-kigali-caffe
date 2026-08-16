import React from 'react';
import { Coffee, Heart, Utensils, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Coffee,
      title: 'Our Coffee Philosophy',
      tag: 'Crafted Daily',
      desc: 'We believe good coffee brings people together. From rich morning espressos to aromatic spiced African teas, every cup is brewed with care and precision.',
    },
    {
      icon: Utensils,
      title: 'Our Food & Pastries',
      desc: 'More than a coffee shop, we offer freshly baked celebration cakes, tasty sandwiches, savory snacks, and hearty fast food to fuel your day in Kigali.',
    },
    {
      icon: Heart,
      title: 'Our Community Role',
      desc: 'Nestled in Kigali City Market, we are dedicated to providing a relaxed, clean, and welcoming haven where locals, shoppers, and travelers can pause and recharge.',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F5EFE6] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADDCF] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Our Brand Identity</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-4">
            More Than Coffee
          </h2>

          <p className="text-sm sm:text-base text-[#665041] leading-relaxed">
            Great coffee. Good food. Beautiful moments. Kigali.
          </p>
        </div>

        {/* 2-Column Split: Story & Visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-[#E8DDCF] shadow-sm space-y-4">
              <h3 className="font-serif text-2xl font-bold text-[#261B14]">
                Our Story & Commitment
              </h3>
              <p className="text-xs sm:text-sm text-[#665041] leading-relaxed">
                House of Coffee was established to offer Kigali an authentic, high-quality coffee and food destination right at the heartbeat of Kigali City Market on KN 2 St.
              </p>
              <p className="text-xs sm:text-sm text-[#665041] leading-relaxed">
                Whether customers come for our acclaimed custom celebration cakes, a quick takeaway cappuccino on the go, or a quiet space to meet a colleague, our priority is always genuine warmth, consistent taste, and heartfelt hospitality.
              </p>
              
              <div className="pt-2 flex flex-wrap gap-2 text-xs text-[#8D5B38] font-medium">
                <span className="bg-[#FAF4ED] px-3 py-1 rounded-full border border-[#EFE2D3]">
                  ✓ Authentic Kigali Café
                </span>
                <span className="bg-[#FAF4ED] px-3 py-1 rounded-full border border-[#EFE2D3]">
                  ✓ Celebration Cakes
                </span>
                <span className="bg-[#FAF4ED] px-3 py-1 rounded-full border border-[#EFE2D3]">
                  ✓ Relaxed Oasis
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E5DACD] h-60 sm:h-72">
              <img
                src={ASSET_IMAGES.hero}
                alt="House of Coffee experience"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E5DACD] h-60 sm:h-72 mt-6">
              <img
                src={ASSET_IMAGES.cakes}
                alt="House of Coffee celebration cakes"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#EADBCE] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#F4EDE5] text-[#8D5B38] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#261B14] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#665041] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
