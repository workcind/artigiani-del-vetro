
import React, { useState, useMemo } from 'react';
import { 
  Download, 
  Calculator, 
  CheckCircle, 
  Info, 
  Ruler, 
  Loader2, 
  AlertTriangle, 
  Layers,
  ChevronRight,
  Shield,
  Grid,
  AlertCircle
} from 'lucide-react';
import { 
  PRICE_LIST, 
  CATEGORIES,
  INSTALLATION_BASE_FEE, 
  EMERGENCY_SURCHARGE,
  PHONE_NUMBER,
  ADDRESS,
  EMAIL
} from '../constants';

const QuoteCalculator: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  
  const [width, setWidth] = useState<number>(100); 
  const [height, setHeight] = useState<number>(100); 
  const [widthError, setWidthError] = useState<string | null>(null);
  const [heightError, setHeightError] = useState<string | null>(null);
  
  const [install, setInstall] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Limiti di validazione
  const MIN_DIMENSION = 1; // cm
  const MAX_DIMENSION = 600; // cm (limite ragionevole per lastre standard)

  const validateWidth = (val: number) => {
    if (isNaN(val) || val < MIN_DIMENSION) {
      setWidthError(`Minimo ${MIN_DIMENSION} cm`);
      return false;
    }
    if (val > MAX_DIMENSION) {
      setWidthError(`Massimo ${MAX_DIMENSION} cm`);
      return false;
    }
    setWidthError(null);
    return true;
  };

  const validateHeight = (val: number) => {
    if (isNaN(val) || val < MIN_DIMENSION) {
      setHeightError(`Minimo ${MIN_DIMENSION} cm`);
      return false;
    }
    if (val > MAX_DIMENSION) {
      setHeightError(`Massimo ${MAX_DIMENSION} cm`);
      return false;
    }
    setHeightError(null);
    return true;
  };

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setWidth(val);
    validateWidth(val);
  };

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setHeight(val);
    validateHeight(val);
  };

  // Filtra i prodotti (sottocategorie/tipi di vetro) in base alla macro-categoria selezionata
  const subcategories = useMemo(() => {
    if (!selectedCategoryId) return [];
    return PRICE_LIST.filter(item => item.category === selectedCategoryId);
  }, [selectedCategoryId]);

  const selectedService = useMemo(() => 
    PRICE_LIST.find(s => s.id === selectedServiceId) || null
  , [selectedServiceId]);

  const isInputValid = useMemo(() => {
    return !widthError && !heightError && width >= MIN_DIMENSION && height >= MIN_DIMENSION;
  }, [width, height, widthError, heightError]);

  const area = useMemo(() => {
    if (!isInputValid) return 0;
    return (width * height) / 10000;
  }, [width, height, isInputValid]);

  const billedArea = useMemo(() => {
    if (!selectedService || !isInputValid) return 0;
    return Math.max(area, selectedService.min_billing || 0);
  }, [area, selectedService, isInputValid]);

  const total = useMemo(() => {
    if (!selectedService || !isInputValid) return 0;
    let base = selectedService.unit === 'mq' ? billedArea * selectedService.price : selectedService.price;
    if (install) base += INSTALLATION_BASE_FEE;
    if (emergency) base += EMERGENCY_SURCHARGE;
    return base;
  }, [selectedService, billedArea, install, emergency, isInputValid]);

  const handleGenerateQuote = async () => {
    if (!selectedService || !isInputValid) return;
    setIsProcessing(true);

    try {
      // @ts-ignore - jsPDF is loaded from CDN in index.html
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      const primaryColor = [37, 99, 235]; // #2563eb
      const darkColor = [15, 23, 42]; // #0f172a
      
      // Header - Brand
      doc.setFillColor(...darkColor);
      doc.rect(0, 0, 210, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont("helvetica", "bold");
      doc.text("ARTIGIANI DEL VETRO ROMA", 20, 20);
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("Eccellenza Artigiana e Posa Certificata", 20, 28);
      
      // Data Preventivo
      doc.setFontSize(9);
      doc.text(`Data: ${new Date().toLocaleDateString('it-IT')}`, 160, 20);
      doc.text(`Ref: ADV-${Math.floor(Math.random() * 10000)}`, 160, 26);

      // Info Aziendali & Contatti (Sotto Header)
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(8);
      doc.setFont("helvetica", "bold");
      doc.text("Sede Operativa:", 20, 50);
      doc.setFont("helvetica", "normal");
      doc.text(ADDRESS, 20, 54);
      doc.text(`Email: ${EMAIL}`, 20, 58);
      doc.text(`Tel: +39 ${PHONE_NUMBER}`, 20, 62);

      // Titolo Documento
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...primaryColor);
      doc.text("PREVENTIVO ESTIMATIVO TECNICO", 20, 80);
      doc.setDrawColor(...primaryColor);
      doc.setLineWidth(0.5);
      doc.line(20, 83, 190, 83);

      // Tabella Dettagli Tecnici
      doc.setFillColor(245, 247, 250);
      doc.rect(20, 90, 170, 45, 'F');
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("CONFIGURAZIONE SELEZIONATA", 25, 98);
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(`Prodotto/Servizio: ${selectedService.name}`, 25, 106);
      doc.text(`Specifica Tecnica: ${selectedService.glass_type}`, 25, 112);
      doc.text(`Dimensioni: ${width} cm (L) x ${height} cm (H)`, 25, 118);
      doc.text(`Superficie Totale: ${area.toFixed(2)} mq`, 25, 124);
      if (selectedService.min_billing && area < selectedService.min_billing) {
        doc.setTextColor(220, 38, 38);
        doc.text(`* Applicato Minimo Fatturabile: ${selectedService.min_billing} mq`, 25, 130);
        doc.setTextColor(0, 0, 0);
      }

      // Tabella Costi
      let currentY = 150;
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("DESCRIZIONE", 20, currentY);
      doc.text("UNITÀ", 120, currentY);
      doc.text("IMPORTO", 160, currentY);
      doc.line(20, currentY + 2, 190, currentY + 2);
      
      currentY += 10;
      doc.setFont("helvetica", "normal");
      doc.text(selectedService.name, 20, currentY);
      doc.text(selectedService.unit === 'mq' ? `${billedArea.toFixed(2)} mq` : "1 pz", 120, currentY);
      const baseCost = selectedService.unit === 'mq' ? billedArea * selectedService.price : selectedService.price;
      doc.text(`€ ${baseCost.toFixed(2)}`, 160, currentY);

      if (install) {
        currentY += 8;
        doc.text("Servizio di Posa Certificata", 20, currentY);
        doc.text("1 pz", 120, currentY);
        doc.text(`€ ${INSTALLATION_BASE_FEE.toFixed(2)}`, 160, currentY);
      }

      if (emergency) {
        currentY += 8;
        doc.text("Supplemento Pronto Intervento 24h", 20, currentY);
        doc.text("1 pz", 120, currentY);
        doc.text(`€ ${EMERGENCY_SURCHARGE.toFixed(2)}`, 160, currentY);
      }

      // Totale
      currentY += 15;
      doc.setFillColor(...primaryColor);
      doc.rect(110, currentY, 80, 15, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("TOTALE STIMATO", 115, currentY + 10);
      doc.text(`€ ${total.toFixed(2)}`, 160, currentY + 10);

      // Note legali e validità
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.setFont("helvetica", "italic");
      const notesY = 230;
      doc.text("NOTE E CONDIZIONI:", 20, notesY);
      doc.text("- I prezzi indicati sono IVA esclusa.", 20, notesY + 5);
      doc.text("- Il presente preventivo ha valore puramente indicativo e non vincolante.", 20, notesY + 10);
      doc.text("- La quotazione definitiva verrà fornita solo dopo verifica tecnica e rilievo misure in loco.", 20, notesY + 15);
      doc.text("- Validità preventivo: 15 giorni dalla data di emissione.", 20, notesY + 20);

      // Footer
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.text("Artigianidelvetroroma - Sede Legale: Via Tortoreto 6, 00132 Roma | www.artigianidelvetroroma.it", 105, 285, { align: "center" });

      doc.save(`Preventivo_ADV_${selectedService.name.replace(/\s+/g, '_')}.pdf`);
      
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error("PDF generation error:", error);
      setIsProcessing(false);
      alert("Errore durante la generazione del PDF. Riprova.");
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-3xl rounded-[2rem] md:rounded-[3.5rem] p-4 sm:p-6 md:p-14 border border-white/10 shadow-2xl overflow-hidden">
      {/* Header Preventivatore */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 md:mb-12 border-b border-white/5 pb-8">
        <div>
          <h4 className="text-white font-black text-3xl md:text-5xl uppercase tracking-tighter leading-none">Smart Quote</h4>
          <p className="text-blue-400 font-black text-[10px] md:text-xs uppercase tracking-[0.3em] mt-2">Configuratore Tecnico Online</p>
        </div>
        <div className="flex items-center gap-3 bg-blue-600/20 px-4 md:px-6 py-3 rounded-2xl border border-blue-500/30">
          <Shield size={18} className="text-blue-400 shrink-0" />
          <span className="text-white text-[9px] md:text-[11px] font-black uppercase tracking-widest leading-tight">Installazioni Certificate Roma</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        <div className="space-y-10">
          
          {/* STEP 1: MACRO-CATEGORIA */}
          <div className="space-y-4">
            <h5 className="text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] flex items-center gap-2">
              <Grid size={14} className="text-blue-500" /> 1. Scegli Categoria
            </h5>
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategoryId(cat.id);
                    setSelectedServiceId(null); 
                  }}
                  className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 group ${
                    selectedCategoryId === cat.id 
                      ? 'bg-blue-600 border-blue-400 text-white shadow-lg' 
                      : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-white/20'
                  }`}
                >
                  <div className={`${selectedCategoryId === cat.id ? 'text-white' : 'text-blue-500 group-hover:scale-110'} transition-transform`}>
                    {cat.icon}
                  </div>
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-center">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: SOTTOCATEGORIA / TIPO DI VETRO */}
          <div className={`space-y-4 transition-all duration-500 ${selectedCategoryId ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-4 pointer-events-none'}`}>
            <h5 className="text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] flex items-center gap-2">
              <Layers size={14} className="text-blue-500" /> 2. Tipo di Vetro / Servizio
            </h5>
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                {subcategories.length > 0 ? subcategories.map(item => (
                    <button 
                        key={item.id}
                        onClick={() => setSelectedServiceId(item.id)}
                        className={`w-full p-4 md:p-5 rounded-2xl text-left transition-all border flex justify-between items-center group ${
                          selectedServiceId === item.id 
                            ? 'bg-slate-800 border-blue-500 text-white shadow-xl ring-1 ring-blue-500/50' 
                            : 'bg-slate-950/30 border-white/5 text-slate-500 hover:border-white/10 hover:bg-slate-900/50'
                        }`}
                    >
                        <div className="min-w-0">
                            <p className={`font-bold text-sm md:text-base truncate ${selectedServiceId === item.id ? 'text-white' : 'text-slate-300'}`}>
                              {item.name}
                            </p>
                            <p className={`text-[9px] md:text-[10px] uppercase font-black tracking-widest mt-1 ${selectedServiceId === item.id ? 'text-blue-400' : 'text-slate-600'}`}>
                              Specifica: {item.glass_type}
                            </p>
                        </div>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${selectedServiceId === item.id ? 'bg-blue-600 border-blue-400 shadow-[0_0_10px_rgba(37,99,235,0.5)]' : 'border-white/10'}`}>
                          {selectedServiceId === item.id && <CheckCircle size={14} className="text-white" />}
                        </div>
                    </button>
                )) : (
                  <div className="p-8 text-center bg-slate-950/20 rounded-2xl border border-dashed border-white/5">
                    <p className="text-slate-600 text-[10px] uppercase font-black tracking-widest">In attesa di categoria...</p>
                  </div>
                )}
            </div>
          </div>

          {/* STEP 3: DIMENSIONI */}
          <div className={`space-y-6 transition-all duration-500 ${selectedServiceId ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-4 pointer-events-none'}`}>
            <h5 className="text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] flex items-center gap-2">
              <Ruler size={14} className="text-blue-500" /> 3. Dimensioni in CM
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                   <label className={`text-[10px] font-black uppercase tracking-widest ${widthError ? 'text-red-500' : 'text-slate-500'}`}>Larghezza</label>
                   <span className="text-blue-500 text-[10px] font-bold">Base</span>
                </div>
                <div className="relative group">
                  <input 
                    type="number" 
                    value={width || ''}
                    onChange={handleWidthChange}
                    className={`w-full h-14 md:h-16 bg-slate-950 border-2 rounded-xl px-6 text-white text-xl focus:ring-4 outline-none font-black transition-all ${
                      widthError ? 'border-red-600/50 focus:border-red-500 focus:ring-red-600/10' : 'border-white/5 focus:border-blue-600 focus:ring-blue-600/10'
                    }`}
                    placeholder="100"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-700 font-bold text-xs uppercase">cm</div>
                </div>
                {widthError && (
                  <p className="text-red-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                    <AlertCircle size={10} /> {widthError}
                  </p>
                )}
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                   <label className={`text-[10px] font-black uppercase tracking-widest ${heightError ? 'text-red-500' : 'text-slate-500'}`}>Altezza</label>
                   <span className="text-blue-500 text-[10px] font-bold">H</span>
                </div>
                <div className="relative group">
                  <input 
                    type="number" 
                    value={height || ''}
                    onChange={handleHeightChange}
                    className={`w-full h-14 md:h-16 bg-slate-950 border-2 rounded-xl px-6 text-white text-xl focus:ring-4 outline-none font-black transition-all ${
                      heightError ? 'border-red-600/50 focus:border-red-500 focus:ring-red-600/10' : 'border-white/5 focus:border-blue-600 focus:ring-blue-600/10'
                    }`}
                    placeholder="100"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-700 font-bold text-xs uppercase">cm</div>
                </div>
                {heightError && (
                  <p className="text-red-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                    <AlertCircle size={10} /> {heightError}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Colonna Risultato Quotazione */}
        <div className="flex flex-col h-full">
          <div className="bg-gradient-to-br from-blue-600/20 via-slate-900 to-slate-950 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 border border-blue-500/20 flex flex-col items-center text-center shadow-2xl h-full justify-between">
            <div className="w-full">
                <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center text-blue-500 mb-8 mx-auto border border-blue-500/30 shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                    <Calculator size={40} />
                </div>
                
                <p className="text-blue-500 font-black text-[10px] md:text-xs uppercase tracking-[0.5em] mb-4">Quotazione Estimativa</p>
                <div className="relative inline-block mb-10">
                    <h5 className="text-white font-black text-7xl md:text-9xl tracking-tighter transition-all">
                        <span className="text-3xl md:text-4xl align-top mr-1 font-normal opacity-30">€</span>
                        {total.toFixed(0)}
                        <span className="text-2xl md:text-3xl opacity-20 ml-1">,{total.toFixed(2).split('.')[1]}</span>
                    </h5>
                    {total > 0 && <div className="absolute -inset-x-4 -inset-y-2 bg-blue-500/5 blur-2xl rounded-full -z-10 animate-pulse"></div>}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                    <button 
                        onClick={() => setInstall(!install)}
                        className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border transition-all flex flex-col items-center gap-1 ${install ? 'bg-blue-600 border-blue-400 text-white shadow-xl shadow-blue-600/20' : 'bg-slate-950/50 border-white/5 text-slate-500 hover:text-slate-400 hover:bg-slate-900'}`}
                    >
                        Posa Certificata
                        <span className="text-[8px] opacity-60">Inclusa</span>
                    </button>
                    <button 
                        onClick={() => setEmergency(!emergency)}
                        className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border transition-all flex flex-col items-center gap-1 ${emergency ? 'bg-red-600 border-red-500 text-white shadow-xl shadow-red-600/20' : 'bg-slate-950/50 border-white/5 text-slate-500 hover:text-red-400 hover:bg-slate-900'}`}
                    >
                        Urgenza 24h
                        <span className="text-[8px] opacity-60">+ Surcharge</span>
                    </button>
                </div>
            </div>

            <div className="w-full space-y-6">
                <div className="bg-slate-950/60 p-5 rounded-2xl border border-white/5 text-left">
                    <div className="flex justify-between items-center text-[10px] mb-3">
                        <span className="text-slate-500 uppercase font-black tracking-widest">Riepilogo Tecnico</span>
                        <span className="text-blue-500 font-black uppercase tracking-widest">{area.toFixed(2)} MQ</span>
                    </div>
                    {selectedService && (
                      <p className="text-[11px] text-white font-bold leading-tight">
                        {selectedService.name} - <span className="text-slate-500 font-medium">{selectedService.glass_type}</span>
                      </p>
                    )}
                    {selectedService?.min_billing && area < selectedService.min_billing && isInputValid && (
                        <div className="flex items-center gap-2 text-amber-500/80 text-[9px] font-black uppercase mt-3 pt-3 border-t border-white/5">
                            <AlertTriangle size={12} /> Applica Minimo Fatturabile ({selectedService.min_billing}mq)
                        </div>
                    )}
                    {!isInputValid && (
                      <div className="flex items-center gap-2 text-red-500 text-[9px] font-black uppercase mt-3 pt-3 border-t border-white/5">
                          <AlertCircle size={12} /> Dimensioni non valide
                      </div>
                    )}
                </div>

                <button 
                    onClick={handleGenerateQuote}
                    disabled={!selectedServiceId || total <= 0 || isProcessing || !isInputValid}
                    className="group w-full h-16 md:h-22 bg-white text-blue-950 font-black text-lg md:text-xl rounded-2xl flex items-center justify-center gap-4 transition-all hover:bg-blue-50 hover:shadow-2xl active:scale-95 disabled:opacity-20 disabled:pointer-events-none"
                >
                    {isProcessing ? (
                      <Loader2 className="animate-spin" size={28} />
                    ) : isSuccess ? (
                      <>
                        <CheckCircle size={28} />
                        <span>PDF PRONTO</span>
                      </>
                    ) : (
                      <>
                        <Download size={28} className="group-hover:translate-y-1 transition-transform" />
                        <span>PREVENTIVO PDF</span>
                      </>
                    )}
                </button>
                
                <p className="text-[8px] text-slate-600 font-black uppercase tracking-[0.4em] leading-relaxed">
                    Preventivo indicativo basato su listino Artigiani del Vetro 2024.<br/>
                    Soggetto a verifica tecnica in loco.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteCalculator;
