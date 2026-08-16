import React, { useState } from 'react';
import { STORY_STEPS } from '../data/coffeeHouseData';
import { Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';

export const HorizontalStory: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = () => {
    setActiveStep((prev) => (prev + 1) % STORY_STEPS.length);
  };

  const prevStep = () => {
    setActiveStep((prev) => (prev - 1 + STORY_STEPS.length) % STORY_STEPS.length);
  };

  const current = STORY_STEPS[activeStep];

  return (
    <section id="story" className="py-20 sm:py-28 bg-[#1F140D] text-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#342217] text-[#E8BD94] text-xs font-semibold uppercase tracking-wider mb-3 border border-[#523725]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Signature Journey</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
              From Coffee to Cake
            </h2>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center gap-3">
            <span className="text-xs text-[#C4A992]">
              {activeStep + 1} of {STORY_STEPS.length}
            </span>
            <button
              id="btn-story-prev"
              onClick={prevStep}
              className="p-2.5 rounded-full bg-[#2E1E15] hover:bg-[#422C1E] text-white border border-[#523725] transition-colors"
              aria-label="Previous story stage"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="btn-story-next"
              onClick={nextStep}
              className="p-2.5 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white shadow transition-colors"
              aria-label="Next story stage"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Step Indicator Badges */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {STORY_STEPS.map((step, idx) => (
            <button
              key={step.step}
              onClick={() => setActiveStep(idx)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeStep === idx
                  ? 'bg-[#8D5B38] text-white shadow-lg'
                  : 'bg-[#2E1E15] text-[#C4A992] hover:bg-[#3E291C] hover:text-white border border-[#473022]'
              }`}
            >
              <span className="font-bold text-[10px] opacity-75">{step.step}</span>
              <span>{step.accentWord}</span>
            </button>
          ))}
        </div>

        {/* Story Focus Showcase Card */}
        <div className="bg-[#291A11] rounded-3xl overflow-hidden border border-[#4A3222] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Visual Media */}
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[460px] bg-[#160E0A] overflow-hidden">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#291A11] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#291A11]" />
              
              <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono font-bold text-[#E6A055]">
                STAGE {current.step}
              </div>
            </div>

            {/* Narrative Content */}
            <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#E6A055] block mb-1">
                  {current.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {current.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#D6C5B6] font-light leading-relaxed">
                {current.description}
              </p>

              <div className="pt-4 border-t border-[#442D1E] flex items-center justify-between">
                <a
                  href="#menu"
                  className="text-xs sm:text-sm font-semibold text-[#E8BD94] hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Explore related items</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                <div className="flex gap-1.5">
                  {STORY_STEPS.map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className={`h-1.5 rounded-full transition-all ${
                        activeStep === dotIdx ? 'w-6 bg-[#E6A055]' : 'w-1.5 bg-[#523725]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
