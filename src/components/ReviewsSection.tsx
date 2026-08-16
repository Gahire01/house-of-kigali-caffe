import React from 'react';
import { Star, MessageSquare, ExternalLink, ShieldCheck, Quote } from 'lucide-react';
import { REVIEWS_DATA } from '../data/coffeeHouseData';
import { BusinessInfo } from '../types';

interface ReviewsSectionProps {
  businessInfo: BusinessInfo;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ businessInfo }) => {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#F5EFE6] text-[#261B14] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Hero Component */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADDCF] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Google Maps Verified Reviews</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-4">
            Loved by Kigali
          </h2>

          <div className="flex items-center justify-center gap-3 my-4">
            <div className="flex items-center text-[#E6A055]">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
              <Star className="w-6 h-6 text-[#D6C1AE]" />
            </div>
            <span className="font-serif text-3xl font-bold text-[#261B14]">
              {businessInfo.rating.toFixed(1)}
            </span>
            <span className="text-sm font-medium text-[#7A6455]">
              ({businessInfo.reviewCount} Google Reviews)
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#614E40] max-w-lg mx-auto">
            See what customers in Kigali say about our coffee, cakes, food specials, and relaxed market atmosphere.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8DCCF] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#E6A055]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <span className="text-[11px] font-semibold text-[#8D5B38] bg-[#F7F1EB] px-2.5 py-1 rounded-full">
                    {rev.categoryTag}
                  </span>
                </div>

                <h4 className="font-serif text-lg font-bold text-[#261B14] mb-2.5 flex items-center gap-2">
                  <Quote className="w-4 h-4 text-[#8D5B38] shrink-0" />
                  <span>{rev.highlight}</span>
                </h4>

                <p className="text-xs sm:text-sm text-[#665243] leading-relaxed italic mb-6">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F2E8DE] flex items-center justify-between text-xs text-[#8A7363]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#8D5B38] text-white flex items-center justify-center font-bold text-xs">
                    {rev.author[0]}
                  </div>
                  <div>
                    <span className="font-semibold text-[#261B14] block">{rev.author}</span>
                    <span className="text-[10px] text-[#A69080]">{rev.dateTag}</span>
                  </div>
                </div>

                <span className="text-[11px] font-medium text-[#8D5B38]">{rev.source}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to Google Reviews */}
        <div className="text-center">
          <a
            id="btn-reviews-google"
            href={businessInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
          >
            <span>Read More Reviews on Google</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
