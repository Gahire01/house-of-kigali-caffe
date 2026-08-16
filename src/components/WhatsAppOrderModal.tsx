import React, { useState } from 'react';
import { X, MessageSquare, Phone, Trash2, Plus, Minus, ShoppingBag, Send, MapPin, Clock } from 'lucide-react';
import { OrderItem, BusinessInfo } from '../types';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderItems: OrderItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearOrder: () => void;
  businessInfo: BusinessInfo;
}

export const WhatsAppOrderModal: React.FC<WhatsAppOrderModalProps> = ({
  isOpen,
  onClose,
  orderItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearOrder,
  businessInfo,
}) => {
  const [orderType, setOrderType] = useState<'Takeaway' | 'Dine-In' | 'Delivery'>('Takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  if (!isOpen) return null;

  const generateWhatsAppMessage = () => {
    let msg = `*House of Coffee Kigali — Order Inquiry*%0A`;
    msg += `--------------------------------%0A`;
    msg += `*Order Type:* ${orderType}%0A`;
    if (customerName.trim()) msg += `*Name:* ${encodeURIComponent(customerName.trim())}%0A`;
    if (customerPhone.trim()) msg += `*Phone:* ${encodeURIComponent(customerPhone.trim())}%0A`;
    msg += `%0A*Items Requested:*%0A`;

    if (orderItems.length === 0) {
      msg += `• General order inquiry / Menu request%0A`;
    } else {
      orderItems.forEach((oi, idx) => {
        msg += `${idx + 1}. ${encodeURIComponent(oi.item.name)} (Qty: ${oi.quantity})%0A`;
      });
    }

    if (customerNotes.trim()) {
      msg += `%0A*Special Instructions / Questions:*%0A${encodeURIComponent(customerNotes.trim())}%0A`;
    }

    msg += `%0A_Sent from House of Coffee Website_`;
    return msg;
  };

  const handleSendToWhatsApp = () => {
    const message = generateWhatsAppMessage();
    const url = `https://wa.me/250788306997?text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <div
      id="whatsapp-order-modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D2C2] text-[#261B14] max-h-[90vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#2B1B12] text-[#FAF7F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366] text-[#111B21] flex items-center justify-center shadow">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                WhatsApp Order Sheet
              </h3>
              <p className="text-xs text-[#C4A992]">
                Instant connection with House of Coffee Kigali
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          
          {/* Order Type Toggle */}
          <div>
            <label className="block text-xs font-bold text-[#5C4638] uppercase tracking-wider mb-2">
              Select Preference
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Takeaway', 'Dine-In', 'Delivery'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setOrderType(type)}
                  className={`py-2.5 px-3 rounded-xl font-semibold text-xs transition-all ${
                    orderType === type
                      ? 'bg-[#8D5B38] text-white shadow'
                      : 'bg-white border border-[#E3D5C5] text-[#6B5546] hover:bg-[#F3ECE2]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Items List */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#5C4638] uppercase tracking-wider">
                Items In Order ({orderItems.length})
              </label>
              {orderItems.length > 0 && (
                <button
                  onClick={onClearOrder}
                  className="text-[11px] text-red-600 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {orderItems.length === 0 ? (
              <div className="p-5 rounded-2xl bg-white border border-[#EAE0D3] text-center space-y-2">
                <ShoppingBag className="w-8 h-8 text-[#C4A992] mx-auto" />
                <p className="font-serif text-sm font-bold text-[#261B14]">
                  Your order sheet is empty
                </p>
                <p className="text-xs text-[#7A6455]">
                  You can still send a general inquiry or go to the Menu section to pick items.
                </p>
                <a
                  href="#menu"
                  onClick={onClose}
                  className="inline-block mt-2 text-xs font-semibold text-[#8D5B38] hover:underline"
                >
                  Browse Menu Items →
                </a>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {orderItems.map((oi) => (
                  <div
                    key={oi.item.id}
                    className="p-3 rounded-xl bg-white border border-[#EADBCE] flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-sm text-[#261B14] truncate">
                        {oi.item.name}
                      </h4>
                      <span className="text-[10px] text-[#8D5B38] bg-[#F7F1EB] px-2 py-0.5 rounded">
                        {oi.item.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(oi.item.id, -1)}
                        className="w-7 h-7 rounded-full bg-[#F3ECE2] hover:bg-[#EADDCF] flex items-center justify-center text-[#261B14]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center font-bold text-xs">
                        {oi.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(oi.item.id, 1)}
                        className="w-7 h-7 rounded-full bg-[#F3ECE2] hover:bg-[#EADDCF] flex items-center justify-center text-[#261B14]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onRemoveItem(oi.item.id)}
                        className="p-1 text-[#9E8573] hover:text-red-600 ml-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Customer Details */}
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Eric M."
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E3D5C5] text-xs sm:text-sm text-[#261B14] focus:outline-none focus:ring-2 focus:ring-[#8D5B38]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                Special Instructions or Questions
              </label>
              <textarea
                rows={2}
                value={customerNotes}
                onChange={(e) => setCustomerNotes(e.target.value)}
                placeholder="e.g. Less sugar for coffee, custom writing on cake, delivery address..."
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E3D5C5] text-xs sm:text-sm text-[#261B14] focus:outline-none focus:ring-2 focus:ring-[#8D5B38]"
              />
            </div>
          </div>

        </div>

        {/* Footer CTAs */}
        <div className="p-5 bg-white border-t border-[#EAE0D3] flex flex-col sm:flex-row gap-3">
          <button
            id="btn-whatsapp-send"
            onClick={handleSendToWhatsApp}
            className="flex-1 py-3 px-5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Send Order via WhatsApp</span>
          </button>

          <a
            href={`tel:${businessInfo.phoneRaw}`}
            className="py-3 px-5 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Call to Confirm</span>
          </a>
        </div>

      </div>
    </div>
  );
};
