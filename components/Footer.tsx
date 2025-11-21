import React from 'react';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-nordin-500 rounded-lg flex items-center justify-center text-white font-bold">N</div>
              <span className="text-xl font-bold text-white">NORDINEX</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Vi bygger morgondagens intelligenta lösningar idag. Din partner för digital transformation och AI-implementering.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Länkar</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Hem</a></li>
              <li><a href="#tjanster" className="hover:text-white transition-colors">Tjänster</a></li>
              <li><a href="#om-oss" className="hover:text-white transition-colors">Om oss</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Karriär</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Mail size={16} /> info@nordinex.se</li>
              <li>Stockholm, Sverige</li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-nordin-500 transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-nordin-500 transition-colors"><Twitter size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-nordin-500 transition-colors"><Github size={18} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Nordinex AB. Alla rättigheter förbehållna.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Integritetspolicy</a>
            <a href="#" className="hover:text-slate-300">Villkor</a>
          </div>
        </div>
      </div>
    </footer>
  );
};