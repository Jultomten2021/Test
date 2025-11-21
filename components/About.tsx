import React from 'react';
import { CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="om-oss" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
             {/* Abstract visual representation of implementation */}
             <div className="aspect-square rounded-3xl bg-slate-100 relative overflow-hidden">
                <img 
                  src="https://picsum.photos/800/800?grayscale" 
                  alt="Team collaborating" 
                  className="object-cover w-full h-full mix-blend-overlay opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-nordin-900/80 to-transparent"></div>
                
                {/* Floating Card 1 */}
                <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur p-6 rounded-xl shadow-lg border border-white/50">
                  <p className="font-bold text-nordin-900 text-lg mb-1">Nordinex Metoden</p>
                  <p className="text-slate-600 text-sm">Från strategi till skalbar kod.</p>
                </div>
             </div>
             {/* Decorative dots */}
             <div className="absolute -z-10 -top-10 -left-10 w-32 h-32 pattern-dots opacity-20"></div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-nordin-accent tracking-wider uppercase mb-2">Vårt Uppdrag</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-nordin-900 mb-6">
              Vi gör AI tillgängligt för <span className="relative inline-block">
                alla
                <span className="absolute bottom-1 left-0 w-full h-3 bg-nordin-accent/20 -z-10"></span>
              </span>
            </h3>
            
            <div className="space-y-6 text-lg text-slate-600">
              <p>
                Vi hjälper organisationer att implementera lösningar från idé till slutlig lansering, 
                vägleder dem genom kritiska steg.
              </p>
              <p>
                Vårt team av experter arbetar med våra kunder för att identifiera deras specifika 
                behov och skapa skräddarsydda lösningar som driver deras verksamhet.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-nordin-500 mt-1 flex-shrink-0" size={20} />
                <p className="text-slate-700 font-medium">Identifiera specifika affärsbehov</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-nordin-500 mt-1 flex-shrink-0" size={20} />
                <p className="text-slate-700 font-medium">Skräddarsydda kodlösningar & integrationer</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-nordin-500 mt-1 flex-shrink-0" size={20} />
                <p className="text-slate-700 font-medium">Fullständigt stöd från idé till lansering</p>
              </div>
            </div>

            <blockquote className="mt-8 border-l-4 border-nordin-accent pl-4 py-2 bg-slate-50 rounded-r-lg">
              <p className="font-bold text-nordin-900 italic">
                "Nordinex gör AI tillgängligt och användbart för alla organisationer, oavsett storlek eller bransch."
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};