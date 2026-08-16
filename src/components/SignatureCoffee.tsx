import React from 'react';
import { Coffee, Flame, Droplets, HeartHandshake, MessageSquare } from 'lucide-react';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

interface SignatureCoffeeProps {
  onOpenOrderModal: () => void;
}

export const SignatureCoffee: React.FC<SignatureCoffeeProps> = ({ onOpenOrderModal }) => {
  const coffeeFeatures = [
    {
      icon: Flame,
      title: 'Carefully Roasted & Ground',
      description: 'Specialty beans ground on demand to lock in peak aroma, nuanced cocoa tones, and a velvety finish.',
    },
    {
      icon: Droplets,
      title: 'Precision Espresso Extraction',
      description: 'Consistent pressure and temperature create the golden crema signature in every cup.',
    },
    {
      icon: Coffee,
      title: 'Silky Textured Micro-Foam',
      description: 'Steamed milk textured to smooth micro-foam perfection for authentic cappuccinos and lattes.',
    },
    {
      icon: HeartHandshake,
      title: 'Served with Kigali Warmth',
      description: 'Prepared with dedication by a team that loves welcoming both regulars and first-time guests.',
    },
  ];

  return (
    <section id="coffee" className="py-20 sm:py-28 bg-[#21150E] text-[#FAF7F2] relative overflow-hidden">
      {/* Warm ambient radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8D5B38]/20 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#B3805B]/15 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#342217] text-[#E8BD94] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#523725]">
            <Coffee className="w-3.5 h-3.5" />
            <span>The Coffee Experience</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Take a Moment. Have a Coffee.
          </h2>

          <p className="text-base sm:text-lg text-[#D6C4B4] font-light leading-relaxed">
            In the rhythmic hustle of Kigali City Market, our coffee is crafted as an invitation to pause, breathe, and savor rich notes of roasted perfection.
          </p>
        </div>

        {/* 2-Column Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Visual Showcase with Coffee Pour & Cup */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[#422C1E] bg-[#160E0A] group">
                <img
                  src={ASSET_IMAGES.coffeeBeans}
                  alt="Fresh coffee extraction with rich dark crema"
                  className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 rounded-xl bg-[#2D1D14] border border-[#4D3323] text-center">
                <span className="block font-serif text-xl text-[#E8BD94] font-bold">100% Passion</span>
                <span className="text-xs text-[#C4A992]">From bean to steaming cup</span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="p-4 rounded-xl bg-[#2D1D14] border border-[#4D3323] text-center">
                <span className="block font-serif text-xl text-[#E8BD94] font-bold">Opens ~6:30 AM</span>
                <span className="text-xs text-[#C4A992]">Ready for your morning start</span>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[#422C1E] bg-[#160E0A] group">
                <img
                  src={ASSET_IMAGES.hero}
                  alt="Artisan Latte in Kigali"
                  className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Details & Feature List */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-5">
              {coffeeFeatures.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-[#2D1D14]/70 border border-[#473022] hover:bg-[#342217] transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#8D5B38] text-white flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-white mb-1">
                        {feat.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#C9B5A5] leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a
                href="#menu"
                className="px-6 py-3 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-sm text-center shadow-lg transition-all"
              >
                Browse Coffee Menu
              </a>
              <button
                onClick={onOpenOrderModal}
                className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Order Coffee via WhatsApp</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
