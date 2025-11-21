import React, { useState } from 'react';
import { Menu, X, Gift, ArrowRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-nordin-900 to-nordin-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              N
            </div>
            <span className="text-xl font-bold text-nordin-900 tracking-tight">NORDINEX</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#tjanster" className="text-sm font-medium text-slate-600 hover:text-nordin-500 transition-colors">Tjänster</a>
            <a href="#om-oss" className="text-sm font-medium text-slate-600 hover:text-nordin-500 transition-colors">Om oss</a>
            <a href="#kontakt" className="text-sm font-medium text-slate-600 hover:text-nordin-500 transition-colors">Kontakt</a>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-nordin-accent transition-colors">
              <Gift size={20} />
            </button>
            <button className="bg-nordin-accent hover:bg-violet-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 flex items-center gap-2">
              Kom igång <ArrowRight size={16} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#tjanster" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-nordin-500">Tjänster</a>
            <a href="#om-oss" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-nordin-500">Om oss</a>
            <a href="#kontakt" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-nordin-500">Kontakt</a>
            <div className="pt-4">
              <button className="w-full bg-nordin-accent text-white px-5 py-3 rounded-lg font-medium flex justify-center items-center gap-2">
                Kom igång
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};