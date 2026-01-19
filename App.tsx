
import React, { useState } from 'react';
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
  Calculator
} from 'lucide-react';
import { SERVICES, PROJECTS, PHONE_NUMBER } from './constants';

const App: React.FC = () => {
  const [filter, setFilter] = useState('Tutti');

  const categories = ['Tutti', ...new Set(PROJECTS.map(p => p.category))];
  const filteredProjects = filter === 'Tutti' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900">
      <SchemaMarkup />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 mesh-gradient">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
        </div>

        <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-10 opacity-40 lg:opacity-100">
           <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80" 
            alt="Interior design with glass Artigianidelvetroroma"
            className="w-full h-full object-cover lg:rounded-l-[100px] shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/40 to-transparent lg:rounded-l-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl">
            {/* Box aggiornato come richiesto dall'utente */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-md border border-blue-500/20 px-4 py-2 rounded-full mb-8 text-blue-400 font-bold text-sm tracking-wide uppercase">
              <Zap size={16} /> Artigiani del vetro
            </div>
            
            <h1 className="font-display font-extrabold text-5xl md:text-8xl text-white mb-8 leading-[1.1]">
              Produzione <br />
              <span className="text-gradient">Vetro a Roma</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-xl">
              Specialisti in vetrate panoramiche, infissi di design e arredo in cristallo su misura. Trasformiamo i tuoi spazi con la maestria artigiana.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="group relative bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-10 py-5 rounded-2xl flex items-center justify-center gap-3 transition-all overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.4)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <Phone size={24} className="relative z-10" />
                <span className="relative z-10">Contattaci Ora</span>
              </a>
              <a 
                href="#preventivo"
                className="glass-dark hover:bg-slate-800 text-white text-lg font-bold px-10 py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl"
              >
                Preventivo Online
                <Calculator size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="servizi" className="py-32 bg-[#010413] relative overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.15),transparent_70%)]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center mb-28">
            <div className="inline-block mb-6 px-6 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-xl">
              <span className="text-blue-400 text-xs font-black uppercase tracking-[0.5em]">La Nostra Gamma</span>
            </div>
            <h3 className="font-display font-black text-5xl md:text-8xl text-white mb-10 tracking-tight leading-none">
              I Nostri <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400">Prodotti</span>
            </h3>
            <p className="text-slate-500 text-xl md:text-2xl max-w-2xl font-medium leading-relaxed">
              Dalla progettazione alla posa in opera: soluzioni in vetro d'eccellenza firmate Artigianidelvetroroma.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <div 
                key={service.id} 
                className="group relative flex flex-col bg-slate-900/40 backdrop-blur-3xl rounded-[3rem] border border-white/[0.05] hover:border-blue-500/40 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden h-full"
              >
                {/* Product Image */}
                <div className="h-64 w-full overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>
                  <div className="absolute top-6 right-6">
                     <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xl">
                        {service.icon}
                     </div>
                  </div>
                </div>

                <div className="p-10 relative z-10 flex flex-col flex-grow">
                  <h4 className="font-display font-black text-2xl text-white mb-6 group-hover:text-blue-400 transition-colors leading-tight line-clamp-2 min-h-[4rem]">
                    {service.title}
                  </h4>
                  <p className="text-slate-500 text-base leading-relaxed font-medium group-hover:text-slate-300 transition-colors mb-8 line-clamp-3 min-h-[4.5rem]">
                    {service.description}
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                     <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-white transition-colors">Vedi Dettagli</span>
                     <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-500">
                       <ArrowRight size={18} className="text-white group-hover:translate-x-1 transition-transform" />
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Calculator Section */}
      <section id="preventivo" className="py-32 bg-[#020617] relative">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.2),transparent_50%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
             <h2 className="text-blue-500 font-black tracking-widest uppercase text-xs mb-4">Preventivatore</h2>
             <h3 className="font-display font-black text-4xl md:text-6xl text-white mb-8">Trasparenza <span className="italic">Digitale</span></h3>
             <p className="text-slate-400 text-lg">Ottieni una stima immediata del costo per la tua nuova installazione a Roma Est. Scarica il PDF e presentalo per bloccare il prezzo del materiale.</p>
          </div>
          <QuoteCalculator />
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="lavori" className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-blue-600 font-extrabold tracking-widest uppercase text-sm mb-4">Gallery Realizzazioni</h2>
            <h3 className="font-display font-black text-4xl md:text-6xl text-slate-900 mb-8 italic">Artigianidelvetroroma in Action</h3>
            <div className="inline-flex p-1.5 bg-slate-100 rounded-[2rem] flex-wrap justify-center gap-1 shadow-inner">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-8 py-3 rounded-[1.8rem] font-bold text-sm transition-all duration-500 ${
                    filter === cat 
                      ? 'bg-white text-blue-600 shadow-xl scale-105' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group relative rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 animate-in fade-in slide-in-from-bottom-10 h-full">
                <div className="aspect-[3/4] overflow-hidden relative h-full">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
                  
                  <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-block bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4">{project.category}</span>
                    <h4 className="font-display font-bold text-2xl text-white mb-2 leading-tight line-clamp-1 min-h-[2rem]">
                      {project.title}
                    </h4>
                    <p className="text-slate-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500 min-h-[2.5rem]">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* ChatBot AI Component */}
      <ChatBot />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <a href={`https://wa.me/${PHONE_NUMBER.replace(/\s+/g, '')}`} className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-[0_10px_30px_rgba(34,197,94,0.4)] hover:scale-110 active:scale-90 transition-all group">
          <MessageCircle size={32} />
        </a>
        <a href={`tel:${PHONE_NUMBER}`} className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:scale-110 active:scale-90 transition-all">
          <Phone size={32} className="animate-pulse" />
        </a>
      </div>
    </div>
  );
};

export default App;
