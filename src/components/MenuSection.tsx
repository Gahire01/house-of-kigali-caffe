import React, { useState, useMemo } from 'react';
import { Search, Plus, Check, MessageSquare, Phone, Sparkles, Filter, ShoppingBag } from 'lucide-react';
import { MenuItem, MenuCategoryType } from '../types';
import { MENU_CATEGORIES } from '../data/coffeeHouseData';

interface MenuSectionProps {
  menuItems: MenuItem[];
  selectedCategory: MenuCategoryType;
  onSelectCategory: (cat: MenuCategoryType) => void;
  onAddToCart: (item: MenuItem) => void;
  cartItemIds: string[];
  onOpenOrderModal: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  cartItemIds,
  onOpenOrderModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DC] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Café & Food Selection</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-4">
            House of Coffee Menu
          </h2>

          <p className="text-sm sm:text-base text-[#665041] leading-relaxed">
            Freshly prepared every day at Kigali City Market. Build your order sheet below to send directly via WhatsApp or call our counter.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mb-10 space-y-5">
          
          {/* Search bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-[#8D6B53] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="menu-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee, cakes, snacks, fast food..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E3D5C5] focus:outline-none focus:ring-2 focus:ring-[#8D5B38] text-sm text-[#261B14] placeholder-[#9E8675] shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#8D6B53] hover:text-[#261B14]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {MENU_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-tab-${cat.id}`}
                  onClick={() => onSelectCategory(cat.id as MenuCategoryType)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#8D5B38] text-white shadow-md'
                      : 'bg-white text-[#6B5546] hover:bg-[#F3ECE2] border border-[#E8DDCF]'
                  }`}
                >
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white rounded-3xl border border-[#E8DDCF] max-w-md mx-auto">
            <Filter className="w-10 h-10 text-[#C4A992] mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#261B14] mb-1">No items found</h3>
            <p className="text-xs text-[#7A6455] mb-4">
              Try adjusting your search query or switching categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="px-4 py-2 rounded-full bg-[#8D5B38] text-white text-xs font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const inCart = cartItemIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  className="bg-white rounded-2xl overflow-hidden border border-[#EBE0D3] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Image Preview */}
                  <div className="relative h-48 overflow-hidden bg-[#2D1F17]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {item.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#8D5B38] text-white shadow">
                        {item.badge}
                      </span>
                    )}

                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-black/60 backdrop-blur-md text-[#EADBCE]">
                      {item.categoryLabel}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#261B14] mb-1.5 group-hover:text-[#8D5B38] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#6B5546] leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F2EAE0] flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#8D6B53] font-medium italic truncate">
                        {item.priceNote || 'Inquire at counter'}
                      </span>

                      <button
                        id={`btn-add-item-${item.id}`}
                        onClick={() => onAddToCart(item)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
                          inCart
                            ? 'bg-[#25D366] text-[#111B21]'
                            : 'bg-[#F4EDE5] hover:bg-[#8D5B38] text-[#70482B] hover:text-white'
                        }`}
                        title="Add to WhatsApp Order Sheet"
                      >
                        {inCart ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Order</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Order Floating Banner CTA */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#2D1F17] text-[#FAF7F2] border border-[#4D3526] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Ready to place an order or ask for custom items?
            </h4>
            <p className="text-xs sm:text-sm text-[#C4A992]">
              Order directly through our verified WhatsApp or call our Kigali City Market counter.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              id="btn-menu-open-sheet"
              onClick={onOpenOrderModal}
              className="px-5 py-3 rounded-full bg-[#E6A055] hover:bg-[#D99347] text-[#241A14] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Review Order Sheet</span>
            </button>

            <a
              id="btn-menu-call"
              href="tel:+250788306997"
              className="px-5 py-3 rounded-full bg-[#3D291D] hover:bg-[#523827] text-white font-medium text-xs sm:text-sm border border-[#6B4B35]/40 flex items-center gap-2 transition-colors"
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
