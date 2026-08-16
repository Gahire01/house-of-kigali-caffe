import React, { useState } from 'react';
import { X, Save, Clock, RefreshCw, CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react';
import { BusinessInfo } from '../types';

interface CustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  businessInfo: BusinessInfo;
  onUpdateBusinessInfo: (updated: BusinessInfo) => void;
  onResetDefaults: () => void;
}

export const CustomizerDrawer: React.FC<CustomizerDrawerProps> = ({
  isOpen,
  onClose,
  businessInfo,
  onUpdateBusinessInfo,
  onResetDefaults,
}) => {
  const [hours, setHours] = useState(businessInfo.openingHours);
  const [notice, setNotice] = useState(businessInfo.openingNotice);
  const [phone, setPhone] = useState(businessInfo.phone);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdateBusinessInfo({
      ...businessInfo,
      openingHours: hours,
      openingNotice: notice,
      phone: phone,
      phoneRaw: phone.replace(/[^0-9+]/g, ''),
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleHourChange = (index: number, newTime: string) => {
    const updated = [...hours];
    updated[index].hours = newTime;
    setHours(updated);
  };

  return (
    <div
      id="customizer-cms-modal"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D2C2] text-[#261B14] max-h-[90vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#2B1B12] text-[#FAF7F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8D5B38] text-white flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Café Management & Hours Editor
              </h3>
              <p className="text-xs text-[#C4A992]">
                Update confirmable hours & notices in real time
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          
          <div className="p-3.5 rounded-xl bg-[#F4EDE5] border border-[#E3D5C5] flex items-start gap-2.5 text-xs text-[#6B5546]">
            <Info className="w-4 h-4 text-[#8D5B38] shrink-0 mt-0.5" />
            <p>
              House of Coffee verified listing specifies opening at <strong>~6:30 AM</strong>. You can update specific closing times or custom announcements below. Changes are saved immediately.
            </p>
          </div>

          {/* Opening Notice */}
          <div>
            <label className="block text-xs font-bold text-[#5C4638] uppercase tracking-wider mb-1.5">
              Notice / Announcement
            </label>
            <textarea
              rows={2}
              value={notice}
              onChange={(e) => setNotice(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E3D5C5] text-xs sm:text-sm text-[#261B14] focus:outline-none focus:ring-2 focus:ring-[#8D5B38]"
            />
          </div>

          {/* Daily Hours List */}
          <div>
            <label className="block text-xs font-bold text-[#5C4638] uppercase tracking-wider mb-2">
              Daily Opening Hours
            </label>
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {hours.map((item, idx) => (
                <div
                  key={item.day}
                  className="p-2.5 rounded-xl bg-white border border-[#EADBCE] flex items-center justify-between gap-3"
                >
                  <span className="w-24 font-bold text-xs text-[#261B14] shrink-0">
                    {item.day}
                  </span>
                  <input
                    type="text"
                    value={item.hours}
                    onChange={(e) => handleHourChange(idx, e.target.value)}
                    placeholder="e.g. 6:30 AM – 9:00 PM"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E3D5C5] text-xs text-[#261B14] focus:outline-none focus:ring-1 focus:ring-[#8D5B38]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Phone verification */}
          <div>
            <label className="block text-xs font-bold text-[#5C4638] uppercase tracking-wider mb-1">
              Verified Phone Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E3D5C5] text-xs sm:text-sm text-[#261B14]"
            />
          </div>

        </div>

        {/* Footer */}
        <div className="p-5 bg-white border-t border-[#EAE0D3] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDefaults}
            className="px-4 py-2.5 rounded-full text-xs font-medium text-[#7A6455] hover:bg-[#F3ECE2] flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-3">
            {savedSuccess && (
              <span className="text-xs text-green-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Saved!
              </span>
            )}

            <button
              onClick={handleSave}
              className="py-2.5 px-6 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
