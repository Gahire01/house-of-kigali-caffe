import React from 'react';
import { Coffee, ArrowLeft } from 'lucide-react';

interface NotFoundViewProps {
  onBackHome: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-screen bg-[#1F130B] text-[#FAF7F2] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#8D5B38] text-white flex items-center justify-center mx-auto shadow-xl">
          <Coffee className="w-8 h-8" />
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
          Oops. Your coffee break took a wrong turn.
        </h1>

        <p className="text-sm text-[#C4A992] leading-relaxed">
          Let&apos;s get you back to House of Coffee in Kigali City Market.
        </p>

        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-sm shadow-lg transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </div>
  );
};
