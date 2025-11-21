import React from 'react';
import { Code, Brain, Rocket, ShieldCheck } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

export const Services: React.FC = () => {
  return (
    <section id="tjanster" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-nordin-900 mb-4">Våra Tjänster</h2>
          <p className="text-slate-600 text-lg">
            Vi kombinerar djup teknisk expertis med strategisk affärsförståelse för att leverera värde snabbt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={Brain}
            title="AI Strategi"
            description="Vi hjälper er att navigera i AI-landskapet och identifiera högavkastande användningsområden."
            color="bg-purple-500"
          />
          <FeatureCard 
            icon={Code}
            title="Implementering"
            description="Robust kod och arkitektur. Vi bygger skalbara system som integrerar sömlöst med er stack."
            color="bg-blue-500"
          />
          <FeatureCard 
            icon={Rocket}
            title="Lansering"
            description="Från prototyp till produktion. Vi säkerställer en smidig driftstart och övervakning."
            color="bg-indigo-500"
          />
          <FeatureCard 
            icon={ShieldCheck}
            title="Säkerhet & Etik"
            description="Ansvarsfull AI. Vi ser till att era lösningar är säkra, kompatibla och etiskt hållbara."
            color="bg-emerald-500"
          />
        </div>
      </div>
    </section>
  );
};