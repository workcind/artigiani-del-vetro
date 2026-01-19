
import React, { useState, useMemo } from 'react';
import { 
  Download, 
  Calculator, 
  CheckCircle, 
  Info, 
  Ruler, 
  Loader2, 
  AlertTriangle, 
  ArrowLeft,
  Layers,
  ChevronRight,
  Shield
} from 'lucide-react';
import { 
  PRICE_LIST, 
  CATEGORIES,
  INSTALLATION_BASE_FEE, 
  EMERGENCY_SURCHARGE 
} from '../constants';

const QuoteCalculator: React.FC = () => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  
  const [width, setWidth] = useState<number>(100); 
  const [height, setHeight] = useState<number>(100); 
  const [install, setInstall] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedService = useMemo(() => 
    PRICE_LIST.find(s => s.id === selectedServiceId) || null
  , [selectedServiceId]);

  const selectedCategory = useMemo(() => 
    selectedService ? CATEGORIES.find(c => c.id === selectedService.category) : null
  , [selectedService]);

  const categoryProducts = useMemo(() => {
    if (!activeCategoryId) return [];
    return PRICE_LIST.filter(item => item.category === activeCategoryId);
  }, [activeCategoryId]);

  const realAreaMq = useMemo(() => (width * height) / 10000, [width, height]);

  const billedAreaMq = useMemo(() => {
    if (!selectedService) return 0;
    if (selectedService.unit === 'fixed') return 1;
    const min = selectedService.min_billing || 0;
    return Math.max(realAreaMq, min);
  }, [realAreaMq, selectedService]);

  const total = useMemo(() => {
    if (!selectedService || width <= 0 || height <= 0) return 0;
    let basePrice = selectedService.price;
    let calculatedBase = selectedService.unit === 'mq' 
      ? billedAreaMq * basePrice 
      : basePrice;

    if (selectedService.difficulty_multiplier) {
      calculatedBase *= selectedService.difficulty_multiplier;
    }

    if (install) calculatedBase += INSTALLATION_BASE_FEE;
    if (emergency) calculatedBase += EMERGENCY_SURCHARGE;
    
    return Math.max(0, calculatedBase);
  }, [billedAreaMq, selectedService, install, emergency, width, height]);

  const resetAll = () => {
    setSelectedServiceId(null);
    setActiveCategoryId(null);
    setInstall(false);
    setEmergency(false);
    setClientName('');
    setClientEmail('');
    setWidth(100);
    setHeight(100);
  };

  const handleGenerateQuote = async () => {
    if (!selectedService || total <= 0) return;
    setIsProcessing(true);
    
    try {
      const jsPDFLib = (window as any).jspdf;
      if (!jsPDFLib) throw new Error("Libreria PDF mancante");
      const doc = new jsPDFLib.jsPDF();
      const quoteId = `AVR-${Math.floor(1000 + Math.random() * 9000)}`;
      
      doc.setFillColor(15, 23, 42); 
      doc.rect(0, 0, 210, 45, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('ARTIGIANI DEL VETRO', 20, 25);
      doc.text(`PREVENTIVO: ${quoteId}`, 155, 25);
      
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(10);
      doc.text(`Cliente: ${clientName || 'Gentile Cliente'}`, 20, 72);
      const splitName = doc.splitTextToSize(`Prodotto: ${selectedService.name}`, 160);
      doc.text(splitName, 20, 80);
      const glassSpecs = doc.splitTextToSize(`Specifica: ${selectedService.glass_type}`, 160);
      doc.text(glassSpecs, 20, 92);
      doc.text(`Dimensioni: ${width}x${height} cm | Totale: ${total.toFixed(2)} €`, 20, 110);
      doc.text(`Sede: Via Tortoreto 6, 00132 Roma`, 20, 280);

      doc.save(`Preventivo_ArtigianiVetro_${quoteId}.pdf`);

      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => { setIsSuccess(false); resetAll(); }, 3000);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  const tooltipText = "Inserisci la misura in centimetri. Il sistema calcolerà automaticamente i metri quadrati effettivi ed applicherà il minimo fatturabile previsto per il materiale selezionato.";

  return (
    <div className="bg-slate-900/80 backdrop-blur-3xl rounded-[2.5rem] md:rounded-[3.5rem] p-5 md:p-14 border border-white/10 shadow-2xl">
      {/* Header - Senza Box Ricerca */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 border-b border-white/5 pb-8">
        <div className="shrink-0">
          <h4 className="text-white font-black text-2xl md:text-4xl uppercase tracking-tighter leading-none">Smart Quote</h4>
          <p className="text-blue-400 font-black text-[10px] uppercase tracking-[0.3em] mt-2">Artigiani del Vetro</p>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-blue-600/10 px-6 py-3 rounded-2xl border border-blue-500/20">
          <Shield size={16} className="text-blue-400" />
          <span className="text-white text-[10px] font-black uppercase tracking-widest">Sistemi Certificati Artigiani del Vetro</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        <div className="space-y-6 md:space-y-8">
          
          {/* SELEZIONE ATTIVA */}
          <div className={`p-1 rounded-[2rem] transition-all duration-500 ${selectedService ? 'bg-gradient-to-r from-blue-600 to-cyan-500 shadow-xl' : 'bg-white/5 border border-dashed border-white/10 opacity-30'}`}>
            <div className="bg-slate-950 rounded-[1.9rem] p-5 flex items-center gap-4 md:gap-6 min-h-[100px] md:min-h-[140px]">
              {selectedService ? (
                <div className="flex items-center gap-4 md:gap-6 animate-in fade-in w-full">
                  <div className="w-12 h-12 md:w-20 md:h-20 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400 border border-blue-500/30 shrink-0">
                    {selectedCategory?.icon || <Layers size={24} />}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-blue-500 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] mb-1">Configurazione Attiva</p>
                    <h5 className="text-white font-black text-lg md:text-2xl truncate">{selectedService.name}</h5>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-cyan-400 text-[8px] md:text-[9px] font-black uppercase bg-cyan-400/10 px-2 py-1 rounded-lg border border-cyan-400/20">
                      <Shield size={10} /> {selectedService.glass_type.split(' ').slice(0,3).join(' ')}...
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4 text-slate-700 p-2">
                  <Info size={24} className="opacity-20" />
                  <p className="text-sm md:text-lg font-bold italic opacity-40">Seleziona un prodotto dal catalogo</p>
                </div>
              )}
            </div>
          </div>

          {/* CATALOGO DINAMICO */}
          <div className="bg-slate-950/40 rounded-[2.5rem] border border-white/5 p-5 md:p-10 relative overflow-hidden">
            {activeCategoryId ? (
              <div className="animate-in fade-in flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                   <button 
                    onClick={() => setActiveCategoryId(null)}
                    className="flex items-center gap-2 text-blue-500 font-black text-[10px] uppercase tracking-widest hover:text-blue-400 transition-colors"
                  >
                    <ArrowLeft size={14} /> Tutte le Categorie
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                  {categoryProducts.map(item => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedServiceId(item.id)}
                      className={`group flex items-center justify-between p-5 rounded-2xl border transition-all ${selectedServiceId === item.id ? 'bg-blue-600 border-blue-500 text-white shadow-xl scale-[1.01]' : 'bg-white/5 border-white/5 text-slate-500 hover:bg-white/10 hover:translate-x-1'}`}
                    >
                      <div className="text-left min-w-0">
                        <p className="font-bold text-base md:text-lg leading-tight truncate">{item.name}</p>
                        <p className={`text-[8px] md:text-[9px] mt-1 font-black uppercase tracking-widest ${selectedServiceId === item.id ? 'text-blue-100' : 'text-slate-600'}`}>{item.glass_type}</p>
                      </div>
                      <ChevronRight size={18} className={selectedServiceId === item.id ? 'rotate-90 text-white' : 'text-slate-800'} />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-center py-6 md:py-10">
                <div className="text-center mb-8">
                  <h6 className="text-white font-black text-xl md:text-2xl uppercase tracking-tighter italic">Catalogo <span className="text-blue-500">Professionale</span></h6>
                  <p className="text-slate-700 text-[9px] font-black uppercase tracking-[0.3em] mt-2">Scegli una categoria per configurare le misure</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategoryId(cat.id)}
                      className="group flex items-center gap-4 p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-1 hover:border-blue-500/30"
                    >
                      <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
                        {cat.icon}
                      </div>
                      <span className="font-black text-[10px] uppercase tracking-widest text-slate-500 group-hover:text-white transition-colors">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* INPUT DIMENSIONI - VISIBILITÀ MIGLIORATA */}
          <div className={`grid grid-cols-2 gap-4 md:gap-6 pt-6 border-t border-white/5 transition-all duration-700 ${selectedService ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}>
            <div className="space-y-2">
              <label className="text-slate-100 text-[11px] font-black uppercase tracking-widest flex items-center gap-1 mb-1">
                Larghezza (cm)
                <span title={tooltipText} className="cursor-help inline-flex items-center">
                  <Info size={12} className="text-blue-400" />
                </span>
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  value={width || ''}
                  onChange={(e) => setWidth(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-600 outline-none font-bold"
                  title={tooltipText}
                />
                <Ruler size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500/50" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-slate-100 text-[11px] font-black uppercase tracking-widest flex items-center gap-1 mb-1">
                Altezza (cm)
                <span title={tooltipText} className="cursor-help inline-flex items-center">
                  <Info size={12} className="text-blue-400" />
                </span>
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  value={height || ''}
                  onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-600 outline-none font-bold"
                  title={tooltipText}
                />
                <Ruler size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500/50" />
              </div>
            </div>
          </div>
        </div>

        {/* COLONNA PREVENTIVO */}
        <div className="flex flex-col">
          <div className="bg-blue-600/10 border border-blue-500/20 rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-12 flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px] pointer-events-none"></div>
            
            <div className="relative z-10 w-full mb-8">
              <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-400 mb-6 mx-auto border border-blue-500/30">
                <Calculator size={32} />
              </div>
              
              <p className="text-blue-500 font-black text-[9px] uppercase tracking-[0.5em] mb-2">Totale Stimato</p>
              <h5 className="text-white font-black text-6xl md:text-8xl tracking-tighter mb-8 transition-all">
                <span className="text-2xl text-blue-500 mr-1 font-normal">€</span>
                {total.toFixed(0)}<span className="text-xl opacity-20">,{total.toFixed(2).split('.')[1]}</span>
              </h5>
              
              {/* COMPUTO DINAMICO */}
              <div className="bg-slate-950/70 p-5 md:p-8 rounded-[2rem] border border-white/5 text-left backdrop-blur-xl w-full max-w-sm mx-auto space-y-4 shadow-inner">
                 <p className="text-slate-100 text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
                   <CheckCircle size={10} className="text-blue-500" /> Parametri Progetto
                 </p>
                 
                 <div className="grid grid-cols-2 gap-2 text-[11px] md:text-sm">
                    <span className="text-slate-400">Superficie</span>
                    <span className="text-white font-black text-right">{realAreaMq.toFixed(2)} mq</span>
                    <span className="text-slate-400">Dimensioni</span>
                    <span className="text-white font-black text-right">{width}x{height} cm</span>
                 </div>

                 <div className="flex flex-col gap-2 pt-3 border-t border-white/5">
                    <span className="text-white/40 font-bold text-[9px] uppercase tracking-widest">Specifica Materiale</span>
                    <span className="text-slate-200 text-[10px] font-black uppercase leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5 block break-words">
                      {selectedService ? selectedService.glass_type : 'Seleziona un articolo per vedere le specifiche'}
                    </span>
                 </div>
                 
                 {selectedService?.min_billing && realAreaMq < selectedService.min_billing && (
                   <div className="mt-2 pt-3 border-t border-white/10 flex items-center gap-2 text-amber-500 text-[9px] font-black uppercase">
                     <AlertTriangle size={12} className="shrink-0" /> Applica Minimo Fatturabile: {selectedService.min_billing} mq
                   </div>
                 )}
              </div>
            </div>

            {/* AZIONI UTENTE */}
            <div className="w-full space-y-4 relative z-10">
              <div className="flex flex-col gap-3">
                <input 
                  type="text" 
                  placeholder="Nome Cliente"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-white/5 rounded-xl p-4 text-white text-sm font-bold placeholder:text-slate-800 focus:ring-1 focus:ring-blue-500 outline-none"
                />
                <input 
                  type="email" 
                  placeholder="Email per PDF"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full bg-slate-950/80 border border-white/5 rounded-xl p-4 text-white text-sm font-bold placeholder:text-slate-800 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => setInstall(!install)}
                  className={`py-3 rounded-xl font-black text-[8px] md:text-[9px] uppercase tracking-widest border transition-all ${install ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/5 border-white/5 text-slate-700'}`}
                >
                  Posa Roma
                </button>
                <button 
                  onClick={() => setEmergency(!emergency)}
                  className={`py-3 rounded-xl font-black text-[8px] md:text-[9px] uppercase tracking-widest border transition-all ${emergency ? 'bg-red-600 border-red-500 text-white' : 'bg-white/5 border-white/5 text-slate-700'}`}
                >
                  Urgenza 24h
                </button>
              </div>

              <button 
                onClick={handleGenerateQuote}
                disabled={total <= 0 || isProcessing || !selectedService}
                className="w-full bg-white text-blue-600 hover:bg-blue-50 disabled:bg-slate-800 disabled:text-slate-700 font-black py-6 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-2xl text-base md:text-xl"
              >
                {isProcessing ? <Loader2 className="animate-spin" size={24} /> : isSuccess ? <CheckCircle size={24} /> : <Download size={24} />}
                {isProcessing ? 'ATTENDI...' : isSuccess ? 'ESEGUITO!' : 'PDF & RESET'}
              </button>
              
              <p className="text-[8px] text-slate-700 font-black uppercase tracking-[0.4em] pt-2">
                Qualità Artigiana Garantita
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteCalculator;
