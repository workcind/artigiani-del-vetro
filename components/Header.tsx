
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, ChevronRight } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

const Logo: React.FC<{ isScrolled: boolean }> = ({ isScrolled }) => (
  <div className="relative group transition-transform duration-500 hover:scale-110">
    {/* Tricolore Border Frame */}
    <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-[#008C45] via-[#F4F5F0] to-[#CD212A] opacity-80 shadow-lg"></div>
    
    {/* Inner Logo Content */}
    <div className="relative w-12 h-12 bg-slate-900 rounded-[14px] flex items-center justify-center overflow-hidden border border-white/10">
      <svg viewBox="0 0 100 100" className="w-8 h-8 drop-shadow-2xl">
        <defs>
          <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="0.4" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Stylized Crystal Shard */}
        <path 
          d="M50 10 L85 35 L85 65 L50 90 L15 65 L15 35 Z" 
          fill="url(#glassGrad)" 
          className="animate-pulse"
          style={{ animationDuration: '3s' }}
        />
        <path 
          d="M50 10 L50 90 M15 35 L85 65 M15 65 L85 35" 
          stroke="white" 
          strokeWidth="1" 
          strokeOpacity="0.3" 
        />
        {/* Reflection Streak */}
        <rect 
          x="-50" y="0" width="200" height="100" 
          fill="url(#shine)" 
          transform="rotate(-45 50 50)"
          className="animate-[shimmer_4s_infinite]"
        />
      </svg>
    </div>
  </div>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#' },
    { label: 'Servizi', href: '#servizi' },
    { label: 'Portfolio', href: '#lavori' },
    { label: 'Preventivo', href: '#preventivo' },
    { label: 'Contatti', href: '#contatti' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'py-3' : 'py-6'}`}>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between px-6 py-3 rounded-[2rem] transition-all duration-500 ${isScrolled ? 'glass shadow-2xl shadow-blue-900/10' : 'bg-transparent'}`}>
          <a href="#" className="flex items-center gap-4 group">
            <Logo isScrolled={isScrolled} />
            <div className="flex flex-col -gap-1">
              <span className={`font-display font-black text-xl tracking-tight leading-none ${isScrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
                ARTIGIANI <span className="text-blue-600 italic">VETRO</span>
              </span>
              <span className={`text-[9px] font-black uppercase tracking-[0.3em] ${isScrolled ? 'text-slate-400' : 'text-slate-400'}`}>Roma</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {menuItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                className={`font-bold text-sm uppercase tracking-widest transition-all hover:text-blue-600 ${isScrolled ? 'text-slate-600' : 'text-slate-600 md:text-white'}`}
              >
                {item.label}
              </a>
            ))}
            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all transform hover:scale-105 shadow-xl shadow-blue-600/30"
            >
              <Phone size={14} />
              Chiama Ora
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className={`lg:hidden p-3 rounded-2xl transition-colors ${isScrolled ? 'bg-slate-100 text-slate-900' : 'bg-white text-slate-900'}`} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[110] glass-dark animate-in fade-in duration-300">
          <div className="flex flex-col h-full p-10">
            <div className="flex justify-between items-center mb-16">
               <span className="font-display font-black text-2xl text-white">
                ARTIGIANI <span className="text-blue-500">VETRO</span>
              </span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2">
                <X size={32} />
              </button>
            </div>
            
            <nav className="flex flex-col gap-8">
              {menuItems.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href} 
                  className="text-4xl font-black text-white hover:text-blue-500 flex items-center justify-between group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                  <ChevronRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" size={32} />
                </a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-4">
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="bg-blue-600 text-white py-6 rounded-[32px] font-black text-2xl text-center shadow-2xl"
              >
                Chiama Ora
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
