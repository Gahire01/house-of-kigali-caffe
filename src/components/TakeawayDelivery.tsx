import React from 'react';
import { Coffee, ShoppingBag, Truck, Phone, MessageSquare } from 'lucide-react';
import { BusinessInfo } from '../types';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

interface TakeawayDeliveryProps {
  businessInfo: BusinessInfo;
  onOpenOrderModal: () => void;
}

export const TakeawayDelivery: React.FC<TakeawayDeliveryProps> = ({
  businessInfo,
  onOpenOrderModal,
}) => {
  const serviceOptions = [
    {
      icon: Coffee,
      title: 'Dine-In',
      tag: 'Relax & Savor',
      description: 'Settle into our cozy seating inside Kigali City Market. Enjoy your hot espresso, warm meals, or dessert cakes in a relaxed ambiance.',
    },
    {
      icon: ShoppingBag,
      title: 'Takeaway',
      tag: 'Quick & Convenient',
      description: 'On your way to work or market errands? Grab your favorite coffee in a secure travel cup and freshly wrapped snacks to go.',
    },
    {
      icon: Truck,
      title: 'No-Contact Delivery',
      tag: 'To Your Doorstep',
      description: 'Enjoy House of Coffee from wherever you are in Kigali, subject to café delivery availability. Contact us via WhatsApp to arrange delivery.',
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#20140D] text-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#342217] text-[#E8BD94] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#523725]">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Convenient Options</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Can&apos;t Stay? Take It With You.
          </h2>

          <p className="text-sm sm:text-base text-[#D4C3B4] font-light leading-relaxed">
            Whether you have time for a slow morning break or need your coffee on the move across Kigali, we make your experience seamless.
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {serviceOptions.map((opt, idx) => {
            const Icon = opt.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-[#2C1C13] border border-[#473022] shadow-xl hover:bg-[#342217] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#8D5B38] text-white flex items-center justify-center shadow">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#E6A055] bg-[#3D281C] px-3 py-1 rounded-full border border-[#5C3D2B]">
                      {opt.tag}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-white mb-3">
                    {opt.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#C9B7A7] leading-relaxed mb-6 font-light">
                    {opt.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#402B1D] text-xs text-[#8D6B53]">
                  Available at House of Coffee Kigali
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#2C1C13] via-[#352318] to-[#2C1C13] border border-[#523725] shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#25D366] text-[#111B21] flex items-center justify-center shrink-0 shadow-lg">
              <MessageSquare className="w-7 h-7 fill-current" />
            </div>
            <div>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Place an Order via WhatsApp
              </h4>
              <p className="text-xs sm:text-sm text-[#D4C3B4]">
                Chat with our Kigali City Market team for takeaway or delivery requests.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
            <a
              id="btn-services-whatsapp"
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-bold text-sm shadow transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Order on WhatsApp</span>
            </a>

            <a
              id="btn-services-call"
              href={`tel:${businessInfo.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-medium text-sm transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call +250 788 306 997</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
