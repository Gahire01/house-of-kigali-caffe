import React, { useState, useEffect } from 'react';
import { GALLERY_ITEMS } from '../data/coffeeHouseData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'cakes', label: 'Cakes' },
    { id: 'food', label: 'Food & Snacks' },
    { id: 'atmosphere', label: 'Atmosphere' },
    { id: 'kigali', label: 'Kigali' },
  ];

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = filteredGallery.findIndex((i) => i.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredGallery.length;
    setSelectedImage(filteredGallery[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedImage) return;
    const currentIndex = filteredGallery.findIndex((i) => i.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + filteredGallery.length) % filteredGallery.length;
    setSelectedImage(filteredGallery[prevIndex]);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') setSelectedImage(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, filteredGallery]);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DC] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <ImageIcon className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Visual Glimpse</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-4">
            The House of Coffee Gallery
          </h2>

          <p className="text-sm sm:text-base text-[#665041] leading-relaxed">
            Take a visual tour through our coffee creations, celebration cakes, savory bites, and the welcoming café vibe.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#8D5B38] text-white shadow-md'
                  : 'bg-white text-[#6B5546] hover:bg-[#F3ECE2] border border-[#E8DDCF]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-[#2D1F17] shadow-sm hover:shadow-xl transition-all duration-300 ${
                idx === 0 || idx === 7 ? 'sm:col-span-2 sm:row-span-2 h-72 sm:h-96' : 'h-64'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#E6A055] block mb-1">
                  {item.categoryLabel}
                </span>
                <h4 className="font-serif text-base sm:text-lg font-bold leading-snug">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedImage && (
        <div
          id="gallery-lightbox"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1C120D] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md border border-white/10 transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md border border-white/10 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md border border-white/10 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Image display */}
            <div className="relative max-h-[70vh] flex items-center justify-center bg-black">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[68vh] w-auto object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Caption bar */}
            <div className="p-6 bg-[#241710] text-[#FAF7F2] border-t border-[#3D291D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#E6A055] uppercase tracking-wider font-semibold">
                  {selectedImage.categoryLabel}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                  {selectedImage.title}
                </h3>
                <p className="text-xs text-[#C4A992] mt-1">
                  {selectedImage.caption}
                </p>
              </div>

              <a
                href="#menu"
                onClick={() => setSelectedImage(null)}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white text-xs font-semibold shrink-0"
              >
                Explore Menu
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
