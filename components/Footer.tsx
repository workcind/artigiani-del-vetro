
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { PHONE_NUMBER, EMAIL, DISTRICTS, ADDRESS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-2xl text-white">
              ARTIGIANI <span className="text-blue-500">VETRO</span>
            </h3>
            <p className="text-slate-400">
              Artigianidelvetroroma: specialisti nella produzione e installazione di sistemi vetrari d'eccellenza. Operiamo con rigore artigianale nei quartieri più esclusivi di Roma Centro e aree limitrofe.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-white">I Nostri Prodotti</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Vetrate Panoramiche VEPA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Infissi e Pareti</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Arredo e Interni</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vetri di Sicurezza</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Specchi su Misura</a></li>
            </ul>
          </div>

          {/* Locations */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-white">Quartieri Serviti</h4>
            <div className="flex flex-wrap gap-2">
              {DISTRICTS.map(city => (
                <span key={city} className="text-[10px] px-2 py-1 bg-slate-800 rounded-md hover:bg-slate-700 cursor-default font-medium uppercase tracking-wider text-slate-400">
                  {city}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500 italic mt-4">
              * Serviamo prioritariamente Roma Centro e i quartieri di pregio entro il Grande Raccordo Anulare con installazioni certificate e consulenza tecnica.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-white">Contatti Diretti</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-blue-500 shrink-0 mt-1" size={18} />
                <div>
                  <a href={`tel:${PHONE_NUMBER}`} className="text-white font-bold hover:text-blue-400">{PHONE_NUMBER}</a>
                  <p className="text-xs">Consulenza Tecnica</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-blue-500 shrink-0 mt-1" size={18} />
                <a href={`mailto:${EMAIL}`} className="hover:text-white text-sm break-all">{EMAIL}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-blue-500 shrink-0 mt-1" size={18} />
                <span className="text-sm">{ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Artigianidelvetroroma - Eccellenza Artigiana a Roma Centro.</p>
          <div className="flex justify-center gap-6 mt-4 text-xs text-slate-500">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Cookie Policy</a>
            <a href="#" className="hover:underline">Vetraio Roma SEO</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
