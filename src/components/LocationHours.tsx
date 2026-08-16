import React from 'react';
import { MapPin, Phone, Clock, Navigation, CheckCircle2, MessageSquare, AlertCircle, Edit3 } from 'lucide-react';
import { BusinessInfo } from '../types';

interface LocationHoursProps {
  businessInfo: BusinessInfo;
  onOpenCMS: () => void;
}

export const LocationHours: React.FC<LocationHoursProps> = ({ businessInfo, onOpenCMS }) => {
  return (
    <section id="location" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DC] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Kigali Location</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-4">
            Find Us in the Heart of Kigali
          </h2>

          <p className="text-sm sm:text-base text-[#665041] leading-relaxed">
            Conveniently situated inside <strong className="text-[#261B14]">Kigali City Market on KN 2 St</strong>, welcoming morning commuters, market shoppers, and afternoon visitors.
          </p>
        </div>

        {/* 2-Column Location & Hours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left Column: Business & Opening Hours Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8DDCF] shadow-md space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#8D5B38] text-white flex items-center justify-center shadow">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#261B14]">
                    House of Coffee
                  </h3>
                  <span className="text-xs text-[#8D5B38] font-medium">
                    Located in {businessInfo.locatedIn}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-[#5C4638] pt-2 border-t border-[#F3ECE2]">
                <div className="flex items-start gap-2.5">
                  <strong className="text-[#261B14] shrink-0 font-medium">Address:</strong>
                  <span>{businessInfo.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <strong className="text-[#261B14] shrink-0 font-medium">Plus Code:</strong>
                  <span className="font-mono text-xs bg-[#F7F1EB] px-2 py-0.5 rounded text-[#7A4E30]">
                    {businessInfo.plusCode}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <strong className="text-[#261B14] shrink-0 font-medium">Telephone:</strong>
                  <a
                    href={`tel:${businessInfo.phoneRaw}`}
                    className="text-[#8D5B38] hover:underline font-semibold"
                  >
                    {businessInfo.phone}
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  id="btn-location-directions"
                  href={businessInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-xs shadow transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>

                <a
                  id="btn-location-call"
                  href={`tel:${businessInfo.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#F4EDE5] hover:bg-[#EADDCF] text-[#6E472C] font-semibold text-xs transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8DDCF] shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-[#8D5B38]" />
                  <h4 className="font-serif text-lg font-bold text-[#261B14]">
                    Opening Hours
                  </h4>
                </div>

                <button
                  onClick={onOpenCMS}
                  className="text-xs text-[#8D5B38] hover:text-[#5E3B23] flex items-center gap-1 font-medium"
                  title="Edit or confirm schedule"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>

              {/* Verified Schedule Note */}
              <div className="p-3.5 rounded-xl bg-[#FBF5EE] border border-[#EFE2D3] text-xs text-[#6B5546] flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#E6A055] shrink-0 mt-0.5" />
                <p>
                  Current Google Maps listing confirms opening around <strong>6:30 AM</strong>. For specific daily closing or public holidays, please confirm directly with the café.
                </p>
              </div>

              {/* Schedule List */}
              <div className="space-y-2 text-xs divide-y divide-[#F5EFE6]">
                {businessInfo.openingHours.map((item) => (
                  <div key={item.day} className="pt-2 flex items-center justify-between">
                    <span className="font-medium text-[#261B14]">{item.day}</span>
                    <span className="text-[#7A6455]">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed & Directions Visual */}
          <div className="lg:col-span-7 h-[420px] sm:h-[530px] rounded-3xl overflow-hidden shadow-xl border border-[#E8DDCF] bg-[#2D1F17] relative">
            <iframe
              title="House of Coffee Kigali Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.5085448375836!2d30.0579998!3d-1.9500001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca4259bb843a9%3A0x6b9d62eb74f323a!2sKigali%20City%20Market!5e0!3m2!1sen!2srw!4v1700000000000!5m2!1sen!2srw"
              className="w-full h-full border-0 filter contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 p-3.5 rounded-2xl bg-[#1C120D]/90 backdrop-blur-md border border-white/10 text-white shadow-xl max-w-xs">
              <span className="text-[10px] text-[#E6A055] uppercase tracking-wider font-bold block mb-1">
                Kigali City Market
              </span>
              <p className="font-serif text-sm font-bold leading-tight">
                KN 2 St, Kigali, Rwanda
              </p>
              <a
                href={businessInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#E8BD94] hover:underline font-medium"
              >
                <span>Open in Google Maps App</span>
                <Navigation className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
