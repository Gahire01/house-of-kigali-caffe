import React from 'react';
import { Users, Clock, Coffee, ShieldCheck, Heart } from 'lucide-react';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

export const CafeAtmosphere: React.FC = () => {
  const experiences = [
    {
      icon: Users,
      title: 'Meet Friends & Connect',
      desc: 'An inviting setting for morning chats, group laughter, and warm reunions.',
    },
    {
      icon: Coffee,
      title: 'Work, Read or Unwind',
      desc: 'A relaxed ambience with comfortable seating to read a book or catch up on remote work.',
    },
    {
      icon: Clock,
      title: 'Morning to Evening Welcome',
      desc: 'Opens around 6:30 AM to greet early market risers and stays ready throughout the day.',
    },
    {
      icon: ShieldCheck,
      title: 'Clean, Safe & Hospitable',
      desc: 'Committed to cleanliness, attentive service, and hygiene standards you can trust.',
    },
  ];

  return (
    <section id="atmosphere" className="py-20 sm:py-28 bg-[#F5EFE6] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DC CE] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <Heart className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Café Atmosphere</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-6">
            A Place to Pause
          </h2>

          <p className="text-base sm:text-lg text-[#614D3F] leading-relaxed">
            Whether you&apos;re catching up with friends, grabbing something on the go, or simply taking a quiet coffee break, House of Coffee is a place to slow down and enjoy the moment.
          </p>
        </div>

        {/* Large Visual Feature */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E3D4C4] mb-12">
          <img
            src={ASSET_IMAGES.atmosphere}
            alt="Interior of House of Coffee in Kigali City Market"
            className="w-full h-80 sm:h-[480px] object-cover object-center filter brightness-95"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between text-white gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#E6A055] font-semibold">
                Kigali City Market • KN 2 St
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-bold mt-1">
                Urban Tranquility in the Heart of Kigali
              </h3>
            </div>

            <a
              href="#location"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#241A14] font-semibold text-xs sm:text-sm hover:bg-[#FAF7F2] shadow-lg transition-colors self-start sm:self-auto"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* 4 Feature Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white border border-[#EADBCE] shadow-sm hover:shadow-md transition-all hover:border-[#C9B39F]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F4EDE5] text-[#8D5B38] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#261B14] mb-2">
                  {exp.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#665041] leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
