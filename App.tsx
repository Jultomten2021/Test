import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { AiConsultant } from './components/AiConsultant';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-nordin-accent selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <AiConsultant />
      </main>
      <Footer />
    </div>
  );
}

export default App;