import React from 'react';
import { ChevronRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-20 w-[500px] h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-[500px] h-[500px] bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        
        {/* Constellation Pattern (SVG) */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" className="text-nordin-900" />
              <line x1="2" y1="2" x2="42" y2="2" stroke="currentColor" className="text-nordin-900" strokeWidth="0.5" />
              <line x1="2" y1="2" x2="2" y2="42" stroke="currentColor" className="text-nordin-900" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-nordin-500 text-sm font-semibold mb-6 border border-blue-100">
            <span className="w-2 h-2 rounded-full bg-nordin-500 animate-pulse"></span>
            Framtidens teknologi är här
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-nordin-900 tracking-tight leading-[1.1] mb-6">
            AI & Kod <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-nordin-500 to-nordin-accent">
              Implementering
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
            Vi hjälper organisationer att implementera lösningar från idé till slutlig lansering, vägleder dem genom kritiska steg. Skräddarsydda lösningar som driver verksamheten framåt.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-nordin-900 hover:bg-slate-800 text-white px-8 py-4 rounded-lg text-base font-semibold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
              Starta Projekt <ChevronRight size={20} />
            </button>
            <button className="bg-white hover:bg-slate-50 text-nordin-900 border border-slate-200 px-8 py-4 rounded-lg text-base font-semibold transition-all flex items-center justify-center gap-2">
              <Play size={18} fill="currentColor" className="text-nordin-500" /> Se hur vi jobbar
            </button>
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-slate-500 font-medium">
            <div className="flex -space-x-2">
              <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/100/100?random=1" alt="User" />
              <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/100/100?random=2" alt="User" />
              <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/100/100?random=3" alt="User" />
              <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs text-slate-600">+50</div>
            </div>
            <p>Betrodd av innovativa företag i Norden</p>
          </div>
        </div>
      </div>
    </section>
  );
};