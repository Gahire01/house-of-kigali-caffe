import React from 'react';
import { Coffee, Cake, UtensilsCrossed, Cookie, GlassWater, ArrowRight } from 'lucide-react';
import { MenuCategoryType } from '../types';
import { ASSET_IMAGES } from '../data/coffeeHouseData';

interface CravingCategoriesProps {
  onSelectCategory: (category: MenuCategoryType) => void;
}

export const CravingCategories: React.FC<CravingCategoriesProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      id: 'coffee' as MenuCategoryType,
      title: 'Coffee & Espresso',
      subtitle: 'Espresso-based drinks, freshly brewed coffee & rich roasts',
      image: ASSET_IMAGES.coffeeBeans,
      icon: Coffee,
      badge: 'Craft Brewed',
    },
    {
      id: 'cakes' as MenuCategoryType,
      title: 'Celebration Cakes',
      subtitle: 'Custom birthday cakes, celebration designs & daily slices',
      image: ASSET_IMAGES.cakes,
      icon: Cake,
      badge: 'Customer Favorite',
    },
    {
      id: 'snacks' as MenuCategoryType,
      title: 'Snacks & Quick Bites',
      subtitle: 'Toasted paninis, flaky savory pastries & breakfast items',
      image: ASSET_IMAGES.food,
      icon: Cookie,
      badge: 'Fresh Daily',
    },
    {
      id: 'fast-food' as MenuCategoryType,
      title: 'Fast Food & Hearty Meals',
      subtitle: 'Casual savory meals, burgers, chips & satisfying café plates',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
      icon: UtensilsCrossed,
      badge: 'Hearty',
    },
    {
      id: 'drinks' as MenuCategoryType,
      title: 'Cold Drinks & Shakes',
      subtitle: 'Fresh tropical fruit juices, chilled iced drinks & creamy shakes',
      image: ASSET_IMAGES.takeaway,
      icon: GlassWater,
      badge: 'Refreshing',
    },
  ];

  return (
    <section id="cravings" className="py-20 bg-[#F5EFE6] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <div className="text-xs font-semibold text-[#8D5B38] uppercase tracking-widest mb-2">
              Explore Our Selection
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#261B14]">
              Something for Every Craving
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm sm:text-base text-[#6B5546] max-w-md">
            From early morning espresso to evening sweet celebrations, discover what House of Coffee has prepared for you today.
          </p>
        </div>

        {/* 5-Card Balanced Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                id={`craving-card-${cat.id}`}
                className={`group relative rounded-3xl overflow-hidden bg-white border border-[#E8DDCF] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Image Container */}
                <div className={`relative overflow-hidden ${index === 0 ? 'h-60 sm:h-72' : 'h-52'}`}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#261B14]/80 text-[#EADBCE] backdrop-blur-md border border-white/10">
                    {cat.badge}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-lg bg-[#8D5B38] text-white flex items-center justify-center">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold">
                        {cat.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-[#6B5546] mb-4 leading-relaxed">
                    {cat.subtitle}
                  </p>

                  <a
                    href="#menu"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.id);
                      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-between text-xs sm:text-sm font-semibold text-[#8D5B38] hover:text-[#5E3B23] pt-2 border-t border-[#F0E6D8] transition-colors group/btn"
                  >
                    <span>View items in {cat.title}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
