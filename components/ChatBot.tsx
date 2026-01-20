import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { MessageSquare, X, Send, Bot, Loader2, Sparkles, ChevronRight } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: "Ciao! Sono Glassy, il tuo esperto tecnico di Vetro Expert Roma. Posso fornirti dettagli su specifiche tecniche, vantaggi e applicazioni di: Vetrate Panoramiche (VEPA), Infissi a Taglio Termico, Vetri di Sicurezza e Arredamento in Cristallo. Chiedimi pure per iniziare!" 
    }
  ]);
  const [suggestions, setSuggestions] = useState<string[]>([
    "Vantaggi VEPA 12mm",
    "Posa infissi certificata",
    "Resistenza vetri P6B"
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current;
      scrollContainer.scrollTo({
        top: scrollContainer.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading, suggestions]);

  const handleSend = async (customMessage?: string) => {
    const messageToSend = customMessage || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMessage = messageToSend.trim();
    setInput('');
    setSuggestions([]); 
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING, description: "La risposta tecnica alla domanda dell'utente." },
              suggestions: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "2 o 3 domande suggerite correlate all'argomento appena trattato." 
              }
            },
            required: ["text", "suggestions"]
          },
          systemInstruction: `Sei "Glassy", l'assistente tecnico senior di Vetro Expert Roma (Artigianidelvetroroma). Fornisci consulenza esperta su prodotti vetrari.
          
KNOWLEDGE BASE:
- VEPA: Vetro 10-12mm temperato, edilizia libera (L. 142/2022), scorrimento o folding. Vantaggi: +abbattimento acustico, +comfort termico.
- INFISSI: Alluminio Taglio Termico, PVC A+, Basso Emissivo + Argon, Triplo vetro per zone rumorose.
- SICUREZZA: Stratificati 3+3.1 per interni, Blindati P6B per massima protezione, Vetri Calpestabili 10+10+10.
- ARREDO: Specchi molati 6mm, Box doccia 8mm anticalcare permanente.

REGOLE DI RISPOSTA:
1. Rispondi SEMPRE in JSON.
2. SINTESI ESTREMA: La tua risposta DEVE essere contenuta in un massimo di 12-14 righe totali.
3. STRUTTURA: Usa elenchi puntati brevi per le specifiche tecniche. Evita lunghi paragrafi narrativi.
4. QUALITÀ: Sii estremamente tecnico e preciso (mastro vetraio), ma vai dritto al punto.
5. Invita al "Preventivatore Online" per i costi dettagliati solo alla fine.
6. Località: Roma (Sede Roma Est/Corcolle) e Provincia.`,
        },
        contents: [...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: [{ text: userMessage }] }]
      });

      const data = JSON.parse(response.text || "{}");
      const botText = data.text || "Errore tecnico. Può riprovare?";
      const nextSuggestions = data.suggestions || [];
      
      setMessages(prev => [...prev, { role: 'model', text: botText }]);
      setSuggestions(nextSuggestions);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Servizio momentaneamente non disponibile. Riprova tra poco o usufruisci del preventivatore automatico." }]);
      setSuggestions(["Preventivo VEPA", "Contatto WhatsApp"]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-48 right-6 md:right-8 z-[100]">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[85vw] sm:w-[380px] md:w-[450px] max-h-[calc(100vh-200px)] min-h-[300px] glass-dark rounded-[2rem] md:rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-white/10 animate-in fade-in slide-in-from-bottom-10 origin-bottom-right">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 md:p-6 flex items-center justify-between shadow-lg shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <h5 className="text-white font-black text-xs md:text-sm uppercase tracking-widest">Glassy AI Expert</h5>
                <p className="text-blue-100 text-[8px] md:text-[10px] font-bold italic tracking-wider">Vetro Expert Roma</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white/80 hover:text-white transition-colors bg-white/10 p-1.5 md:p-2 rounded-lg"
              aria-label="Chiudi assistente"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 md:p-6 space-y-4 custom-scrollbar bg-slate-950/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] md:max-w-[85%] p-3 md:p-4 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-600/20' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-white/5 shadow-xl'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-3 md:p-4 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-3">
                  <Loader2 size={14} className="text-blue-400 animate-spin" />
                  <span className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Analisi tecnica...</span>
                </div>
              </div>
            )}
            
            {!isLoading && suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2 animate-in fade-in">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(suggestion)}
                    className="px-2.5 py-1.5 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 rounded-full text-[9px] md:text-xs text-blue-400 font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
                  >
                    <Sparkles size={10} />
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-3 md:p-4 bg-slate-900 border-t border-white/5 shrink-0">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Scrivi qui..."
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-white text-xs md:text-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-700 font-medium"
              />
              <button 
                onClick={() => handleSend()}
                disabled={isLoading}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-all disabled:opacity-50"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 px-1">
              <p className="text-[7px] md:text-[8px] text-slate-600 font-black uppercase tracking-widest">
                Gemini 3 Flash
              </p>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  document.getElementById('preventivo')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[7px] md:text-[8px] text-blue-500 font-black uppercase tracking-widest hover:underline flex items-center gap-1"
              >
                Preventivatore <ChevronRight size={8} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Launcher Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl transition-all duration-500 hover:scale-110 active:scale-90 ${
          isOpen ? 'bg-slate-800 rotate-90' : 'bg-gradient-to-br from-blue-600 to-cyan-500 hover:shadow-blue-500/50'
        }`}
      >
        {isOpen ? <X size={28} /> : (
          <div className="relative">
            <MessageSquare size={28} />
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-400 rounded-full border-2 border-slate-900 flex items-center justify-center">
              <Sparkles size={10} className="text-white" />
            </div>
          </div>
        )}
      </button>
    </div>
  );
};

export default ChatBot;