import React, { useState } from 'react';
import { Sparkles, Send, Bot, Loader2 } from 'lucide-react';
import { askAiConsultant } from '../services/geminiService';

export const AiConsultant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    
    const result = await askAiConsultant(query);
    
    setResponse(result);
    setLoading(false);
  };

  return (
    <section id="ai-konsult" className="py-20 bg-gradient-to-b from-slate-900 to-nordin-900 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/4 top-0 w-96 h-96 bg-nordin-accent blur-[100px] rounded-full"></div>
        <div className="absolute right-1/4 bottom-0 w-96 h-96 bg-nordin-500 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm mb-6 border border-white/20">
            <Bot size={32} className="text-nordin-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Osäker på var ni ska börja?</h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Fråga vår AI-strateg om hur teknologi kan effektivisera er verksamhet. Få en skräddarsydd analys på sekunder.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-1 border border-white/10 shadow-2xl">
          <div className="bg-slate-950/50 rounded-xl p-6 min-h-[200px] flex flex-col">
            {response ? (
              <div className="flex-grow animate-fade-in">
                <div className="flex gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-nordin-accent flex items-center justify-center flex-shrink-0">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <p className="text-slate-200 leading-relaxed text-lg font-light italic">
                    "{response}"
                  </p>
                </div>
                <button 
                  onClick={() => { setResponse(null); setQuery(''); }}
                  className="mt-4 text-sm text-nordin-accent hover:text-white underline underline-offset-2 transition-colors"
                >
                  Ställ en ny fråga
                </button>
              </div>
            ) : (
               <div className="flex-grow flex flex-col items-center justify-center text-slate-500 py-8">
                 {loading ? (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="animate-spin text-nordin-accent" size={32} />
                      <span className="text-sm animate-pulse">Analyserar din förfrågan...</span>
                    </div>
                 ) : (
                   <>
                     <Sparkles className="mb-2 opacity-50" size={32} />
                     <p>Skriv din fråga nedan, t.ex. "Hur kan AI förbättra min kundtjänst?"</p>
                   </>
                 )}
               </div>
            )}
          </div>
          
          <form onSubmit={handleAsk} className="mt-2 flex gap-2 p-2">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Vad vill du förbättra i din verksamhet?"
              className="flex-grow bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-nordin-accent focus:border-transparent transition-all"
              disabled={loading}
            />
            <button 
              type="submit"
              disabled={loading || !query.trim()}
              className="bg-nordin-accent hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {loading ? 'Tänker...' : <>Analysera <Send size={18} /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};