import React from 'react';
import { Cake, Sparkles, MessageSquare, Phone, CheckCircle2, Gift } from 'lucide-react';
import { ASSET_IMAGES } from '../data/coffeeHouseData';
import { BusinessInfo } from '../types';

interface CakeFeatureProps {
  businessInfo: BusinessInfo;
}

export const CakeFeature: React.FC<CakeFeatureProps> = ({ businessInfo }) => {
  const cakeTypes = [
    {
      title: 'Birthday & Party Cakes',
      desc: 'Layered sponge with customized frostings, toppers, and celebration messages.',
    },
    {
      title: 'Custom Event Cakes',
      desc: 'Tailored dimensions and decorative themes for family milestones and gatherings.',
    },
    {
      title: 'Daily Fresh Bakery Slices',
      desc: 'Chocolate fudge, vanilla gateau, and spiced carrot cakes ready for your afternoon tea.',
    },
    {
      title: 'Dessert Pastries',
      desc: 'Flaky baked pastries and sweet treats to complement your hot coffee.',
    },
  ];

  const cakeWhatsappUrl = `https://wa.me/250788306997?text=${encodeURIComponent(
    "Hello House of Coffee, I would like to inquire about ordering a custom cake / celebration cake for an upcoming occasion."
  )}`;

  return (
    <section id="cakes" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#261B14] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Grid */}
        <div className="bg-[#2B1B12] rounded-3xl sm:rounded-[36px] overflow-hidden shadow-2xl border border-[#4A3222] text-[#FAF7F2]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Content */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#422C1E] text-[#E8BD94] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#5E3F2B]">
                  <Gift className="w-3.5 h-3.5 text-[#E6A055]" />
                  <span>Customer Top Rated</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
                  Made for Every Celebration
                </h2>

                <p className="text-sm sm:text-base text-[#D4C3B4] mb-8 font-light leading-relaxed">
                  In customer reviews, our cakes are frequently celebrated as a standout delight in Kigali. From intimate birthday parties to celebratory gatherings, we craft cakes that look spectacular and taste unforgettable.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {cakeTypes.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#382419] border border-[#523725]">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E6A055] shrink-0" />
                        <span className="font-serif font-bold text-sm text-white">{item.title}</span>
                      </div>
                      <p className="text-[11px] text-[#C4B1A2] pl-5">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 border-t border-[#442D1E] flex flex-col sm:flex-row items-center gap-3">
                <a
                  id="btn-cakes-whatsapp"
                  href={cakeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-bold text-sm shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Ask About Our Cakes</span>
                </a>

                <a
                  id="btn-cakes-call"
                  href={`tel:${businessInfo.phoneRaw}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#3D291D] hover:bg-[#523827] text-white font-medium text-xs sm:text-sm border border-[#6B4B35]/40 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {businessInfo.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] bg-[#1F130D]">
              <img
                src={ASSET_IMAGES.cakes}
                alt="Gourmet celebration cake with vanilla buttercream and wild berries"
                className="w-full h-full object-cover object-center filter brightness-95 contrast-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#2B1B12] lg:via-transparent lg:to-transparent" />
              
              <div className="absolute bottom-6 right-6 left-6 sm:left-auto sm:max-w-xs p-4 rounded-2xl bg-[#1C110B]/85 backdrop-blur-md border border-white/10 text-white shadow-xl">
                <div className="flex items-center gap-1.5 text-[#E6A055] text-xs font-bold mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Custom Orders Welcome</span>
                </div>
                <p className="text-xs text-[#DDD0C4]">
                  Pre-order your bespoke cake via WhatsApp or direct phone call with our team.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
