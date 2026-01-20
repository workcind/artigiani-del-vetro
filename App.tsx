
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SchemaMarkup from './components/SchemaMarkup';
import QuoteCalculator from './components/QuoteCalculator';
import ChatBot from './components/ChatBot';
import { 
  Phone, 
  MessageCircle, 
  ArrowRight, 
  Zap, 
  Calculator,
  X,
  CheckCircle2,
  ChevronLeft
} from 'lucide-react';
import { SERVICES, PROJECTS, PHONE_NUMBER } from './constants';
import { Service } from './types';

const App: React.FC = () => {
  const [filter, setFilter] = useState('Tutti');
  const [selectedAdvantages, setSelectedAdvantages] = useState<Service | null>(null);

  // Gestione tasto ESC per chiusura modal
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedAdvantages(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Impedisce lo scroll del body quando il modal è aperto
  useEffect(() => {
    if (selectedAdvantages) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedAdvantages]);

  const categories = ['Tutti', ...new Set(PROJECTS.map(p => p.category))];
  const filteredProjects = filter === 'Tutti' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900">
      <SchemaMarkup />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 md:pt-20 overflow-hidden bg-[#0f172a]">
        <div className="absolute inset-0 z-0 mesh-gradient opacity-50">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
        </div>

        <div className="absolute inset-0 z-10">
           <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80" 
            alt="Interior design with glass Artigianidelvetro"
            className="w-full h-full object-cover lg:w-1/2 lg:ml-auto lg:rounded-l-[100px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/90 to-transparent lg:bg-gradient-to-r lg:from-[#0f172a] lg:via-[#0f172a]/80 lg:to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full mb-8 font-black text-xs tracking-widest uppercase shadow-lg shadow-blue-600/20">
              <Zap size={14} /> Artigiani del Vetro
            </div>
            
            <h1 className="font-display font-black text-4xl sm:text-6xl md:text-8xl text-white mb-6 leading-[1.1] tracking-tighter">
              Maestri del <br />
              <span className="premium-glass-text">Vetro a Roma</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-xl font-medium">
              Produzione e installazione d'eccellenza. Vetrate panoramiche e arredo in cristallo nei quartieri più esclusivi della Capitale.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="group bg-blue-600 hover:bg-blue-700 text-white text-lg font-black px-8 py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-2xl shadow-blue-600/40"
              >
                <Phone size={24} />
                <span>Chiama Ora</span>
              </a>
              <a 
                href="#preventivo"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-lg font-black px-8 py-5 rounded-2xl flex items-center justify-center gap-3 transition-all border border-white/10"
              >
                Preventivo Online
                <Calculator size={22} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Servizi Section */}
      <section id="servizi" className="py-24 md:py-32 bg-[#010413] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16 md:mb-24">
                <h3 className="font-display font-black text-4xl md:text-7xl text-white mb-6">I Nostri <span className="text-blue-500">Servizi</span></h3>
                <p className="text-slate-500 max-w-2xl mx-auto font-bold uppercase text-[10px] md:text-xs tracking-[0.3em]">Perché scegliere la qualità artigianale a Roma</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {SERVICES.map(s => (
                    <div key={s.id} className="group bg-slate-900/50 p-8 md:p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/50 transition-all hover:-translate-y-2 flex flex-col h-full">
                        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            {s.icon}
                        </div>
                        <h4 className="text-white font-black text-xl mb-3 uppercase tracking-tight">{s.title}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{s.description}</p>
                        <button 
                          onClick={() => setSelectedAdvantages(s)}
                          className="w-full py-4 bg-white/5 hover:bg-blue-600 rounded-2xl text-white font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 border border-white/5 group-hover:border-blue-500/50"
                        >
                            Scopri i vantaggi <ArrowRight size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Modal Vantaggi - OTTIMIZZATO PER SCHERMI DI OGNI DIMENSIONE */}
      {selectedAdvantages && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
          {/* Overlay di chiusura */}
          <div 
            className="absolute inset-0 bg-[#020617]/95 backdrop-blur-2xl cursor-pointer"
            onClick={() => setSelectedAdvantages(null)}
          ></div>
          
          <div className="relative w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-white/10 rounded-[2rem] md:rounded-[3rem] shadow-2xl animate-in slide-in-from-bottom-10 ring-1 ring-white/5 flex flex-col">
            {/* Tasto X in alto (Fisso) */}
            <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
              <button 
                onClick={() => setSelectedAdvantages(null)}
                className="p-3 bg-white/5 hover:bg-red-500 hover:scale-110 rounded-full text-white transition-all shadow-lg backdrop-blur-md"
                title="Chiudi"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Contenuto Scrollabile */}
            <div className="p-6 md:p-14 overflow-y-auto custom-scrollbar flex-grow">
              <div className="flex items-center gap-4 md:gap-5 mb-8 md:mb-10">
                <div className="w-14 h-14 md:w-20 md:h-20 bg-blue-600/20 rounded-2xl md:rounded-3xl flex items-center justify-center text-blue-500 border border-blue-500/30 shadow-[0_0_20px_rgba(37,99,235,0.2)] shrink-0">
                  {selectedAdvantages.icon}
                </div>
                <div>
                  <h4 className="text-white font-black text-2xl md:text-4xl uppercase tracking-tighter leading-none mb-2">
                    {selectedAdvantages.title}
                  </h4>
                  <p className="text-blue-500 font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em]">Benefici Artigianali</p>
                </div>
              </div>

              <div className="space-y-6 md:space-y-8">
                <div className="bg-blue-600/5 p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border border-blue-600/10 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-blue-600/10 transition-colors"></div>
                   <CheckCircle2 size={100} className="absolute -bottom-8 -right-8 text-blue-600/5 rotate-12" />
                   <p className="text-slate-300 text-sm md:text-lg leading-relaxed font-medium relative z-10 italic first-letter:text-3xl md:first-letter:text-5xl first-letter:font-black first-letter:text-blue-500 first-letter:mr-1">
                    "{selectedAdvantages.advantages}"
                   </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <a 
                    href={`tel:${PHONE_NUMBER}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-4 md:py-5 rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                  >
                    Chiedi un sopralluogo
                    <Phone size={16} />
                  </a>
                  <button 
                    onClick={() => {
                      setSelectedAdvantages(null);
                      document.getElementById('preventivo')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-white text-slate-900 py-4 md:py-5 rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all hover:bg-slate-100 active:scale-95"
                  >
                    Calcola Prezzo
                  </button>
                </div>

                <button 
                  onClick={() => setSelectedAdvantages(null)}
                  className="w-full py-4 text-slate-500 hover:text-white font-black text-[9px] md:text-[10px] uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-2"
                >
                  <ChevronLeft size={14} /> Torna ai servizi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio/Lavori */}
      <section id="lavori" className="py-24 md:py-32 bg-[#0f172a]">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                <div>
                    <h3 className="font-display font-black text-4xl md:text-7xl text-white mb-4">Progetti <span className="text-blue-500">Recenti</span></h3>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">Uno sguardo alle nostre installazioni a Roma</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${filter === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProjects.map(p => (
                    <div key={p.id} className="group relative aspect-[16/10] overflow-hidden rounded-[2.5rem] border border-white/10">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90"></div>
                        <div className="absolute bottom-10 left-10">
                            <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">{p.category}</span>
                            <h4 className="text-white font-black text-3xl uppercase tracking-tighter">{p.title}</h4>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Calcolatore Section */}
      <section id="preventivo" className="py-24 md:py-32 bg-[#020617] relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
        <div className="container mx-auto px-4 max-w-7xl">
          <QuoteCalculator />
        </div>
      </section>

      <Footer />
      <ChatBot />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col gap-4">
        <a 
            href={`https://wa.me/${PHONE_NUMBER.replace(/\s+/g, '')}`} 
            className="w-14 h-14 md:w-18 md:h-18 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
            style={{ animationDuration: '3s' }}
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </div>
  );
};

export default App;
