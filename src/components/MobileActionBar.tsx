import React from 'react';
import { Coffee, MapPin, Phone, MessageSquare, ShoppingBag } from 'lucide-react';
import { BusinessInfo } from '../types';

interface MobileActionBarProps {
  businessInfo: BusinessInfo;
  cartCount: number;
  onOpenCart: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  businessInfo,
  cartCount,
  onOpenCart,
}) => {
  return (
    <aside
      id="mobile-sticky-action-bar"
      aria-label="Quick action navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#1E130D]/95 backdrop-blur-lg border-t border-[#3D291D] px-3 py-2 shadow-2xl safe-area-bottom"
    >
      <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto">
        
        {/* Menu Tab */}
        <a
          href="#menu"
          id="mob-action-menu"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[#C4A992] hover:text-white hover:bg-[#342217] transition-all min-h-[44px]"
        >
          <Coffee className="w-5 h-5 text-[#E6A055] mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">Menu</span>
        </a>

        {/* Directions */}
        <a
          href={businessInfo.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="mob-action-directions"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[#C4A992] hover:text-white hover:bg-[#342217] transition-all min-h-[44px]"
        >
          <MapPin className="w-5 h-5 text-[#E6A055] mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">Directions</span>
        </a>

        {/* Call */}
        <a
          href={`tel:${businessInfo.phoneRaw}`}
          id="mob-action-call"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[#C4A992] hover:text-white hover:bg-[#342217] transition-all min-h-[44px]"
        >
          <Phone className="w-5 h-5 text-[#E6A055] mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">Call Us</span>
        </a>

        {/* WhatsApp Order */}
        <button
          onClick={onOpenCart}
          id="mob-action-whatsapp"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-[#25D366] text-[#111B21] font-bold transition-all relative min-h-[44px] shadow"
        >
          <MessageSquare className="w-5 h-5 fill-current mb-0.5" />
          <span className="text-[10px] tracking-tight">WhatsApp</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1A100B] text-white text-[9px] font-bold flex items-center justify-center border border-white/20">
              {cartCount}
            </span>
          )}
        </button>

      </div>
    </aside>
  );
};
