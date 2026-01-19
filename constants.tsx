
import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Ruler, 
  Sparkles,
  Layout,
  Maximize,
  Gem,
  Grid,
  Lock
} from 'lucide-react';
import { Service, Review, FaqItem, Project, PriceItem } from './types';

export const PHONE_NUMBER = "3456730336";
export const EMAIL = "gianluca.girardi99@gmail.com";
export const ADDRESS = "Via Tortoreto 6 - 00132 Roma";

export const CATEGORIES = [
  { id: 'vetrate-panoramiche', name: 'Vetrate Panoramiche', icon: <Maximize size={24} /> },
  { id: 'specchi-arredo', name: 'Specchi e Arredo', icon: <Sparkles size={24} /> },
  { id: 'infissi-pareti', name: 'Infissi e Pareti', icon: <Layout size={24} /> },
  { id: 'sicurezza-blindati', name: 'Vetri di Sicurezza', icon: <ShieldCheck size={24} /> }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Vetrate per Esterni',
    slug: 'vetrate-esterni',
    description: 'Sistemi VEPA e vetrate panoramiche scorrevoli senza profili verticali. Protezione totale dagli agenti atmosferici per balconi e terrazzi senza cubatura.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    icon: <Maximize size={32} />
  },
  {
    id: '2',
    title: 'Arredo e Interni',
    slug: 'arredo-interni',
    description: 'Specchi su misura, pareti divisorie in cristallo e box doccia di design. Soluzioni artigianali per valorizzare ogni ambiente con la trasparenza.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    icon: <Gem size={32} />
  },
  {
    id: '3',
    title: 'Infissi e Pareti',
    slug: 'infissi-pareti',
    description: 'Serramenti in alluminio e PVC con vetri termici a basso emissivo. Pareti in vetro per uffici e residenze con massimo isolamento acustico.',
    image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&w=800&q=80',
    icon: <Grid size={32} />
  },
  {
    id: '4',
    title: 'Vetri di Sicurezza',
    slug: 'vetri-sicurezza',
    description: 'Cristalli antisfondamento, vetri blindati e stratificati certificati. Protezione totale per negozi, banche e abitazioni private a Roma.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    icon: <Lock size={32} />
  }
];

export const PROJECTS: Project[] = [
  { id: 1, title: 'Attico Parioli', category: 'Vetrate Panoramiche', description: 'Installazione sistema VEPA scorrevole su terrazzo curvo.', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Showroom Centro', category: 'Infissi e Pareti', description: 'Pareti divisorie in vetro fumé con profili minimali neri.', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Villa Eur', category: 'Arredo e Interni', description: 'Specchi retroilluminati LED e box doccia a tutta altezza.', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Banca Prati', category: 'Vetri di Sicurezza', description: 'Sostituzione vetrina blindata antieffrazione classe P6B.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' }
];

export const REVIEWS: Review[] = [
  { id: 1, author: 'Marco R.', rating: 5, text: 'Professionali e veloci. La vetrata panoramica ha cambiato la mia casa.', location: 'Roma Nord' },
  { id: 2, author: 'Elena V.', rating: 5, text: 'Specchi bellissimi e montaggio millimetrico. Consigliati!', location: 'Eur' }
];

export const FAQS: FaqItem[] = [
  { question: "Le vetrate panoramiche hanno bisogno di permessi?", answer: "Le VEPA sono considerate edilizia libera se non creano nuovi volumi chiusi." },
  { question: "Quali sono i tempi di posa per gli infissi?", answer: "Dalla conferma d'ordine, i tempi medi sono di circa 15-20 giorni lavorativi per la posa certificata." }
];

export const DISTRICTS = [
  "Centro Storico", 
  "Prati", 
  "Parioli", 
  "Trastevere", 
  "Eur", 
  "San Giovanni", 
  "Flaminio", 
  "Testaccio", 
  "Monteverde", 
  "Garbatella", 
  "Nomentano", 
  "Talenti"
];

export const PRICE_LIST: PriceItem[] = [
  // VETRATE PANORAMICHE
  {
    id: 'vepa-slide',
    name: 'Vetrata Scorrevole VEPA',
    price: 280,
    unit: 'mq',
    category: 'vetrate-panoramiche',
    glass_type: 'Temperato 10mm Extra Clear',
    min_billing: 2.0,
    seo_description: 'Vetrata panoramica scorrevole roma'
  },
  {
    id: 'vepa-fold',
    name: 'Vetrata a Pacchetto VEPA',
    price: 320,
    unit: 'mq',
    category: 'vetrate-panoramiche',
    glass_type: 'Temperato 12mm Termico',
    min_billing: 2.0,
    seo_description: 'Vetrate a pacchetto balconi roma'
  },
  
  // INFISSI E PARETI
  {
    id: 'inf-pvc-std',
    name: 'Infissi PVC Standard A+',
    price: 380,
    unit: 'mq',
    category: 'infissi-pareti',
    glass_type: 'Vetrocamera 4/16/4 Basso Emissivo',
    min_billing: 1.2,
    seo_description: 'Prezzo infissi pvc roma'
  },
  {
    id: 'inf-all-top',
    name: 'Infissi Alluminio Taglio Termico',
    price: 490,
    unit: 'mq',
    category: 'infissi-pareti',
    glass_type: 'Triplo Vetro 4/12/4/12/4 Argon',
    min_billing: 1.2,
    seo_description: 'Serramenti alluminio taglio termico roma'
  },
  {
    id: 'parete-ufficio',
    name: 'Pareti Divisorie Cristallo',
    price: 210,
    unit: 'mq',
    category: 'infissi-pareti',
    glass_type: 'Stratificato 5+5.1 Acustico',
    min_billing: 3.0,
    seo_description: 'Pareti in vetro per uffici roma'
  },

  // SPECCHI E ARREDO
  {
    id: 'specchio-led',
    name: 'Specchio LED su Misura',
    price: 185,
    unit: 'mq',
    category: 'specchi-arredo',
    glass_type: 'Cristallo Argento 6mm Molato',
    min_billing: 0.8,
    seo_description: 'Specchi retroilluminati led roma'
  },
  {
    id: 'box-doccia-top',
    name: 'Box Doccia Designer 8mm',
    price: 450,
    unit: 'fixed',
    category: 'specchi-arredo',
    glass_type: 'Temperato 8mm Anticalcare Nano-tech',
    seo_description: 'Box doccia su misura cristallo roma'
  },
  {
    id: 'mensola-vetro',
    name: 'Mensole in Cristallo',
    price: 45,
    unit: 'fixed',
    category: 'specchi-arredo',
    glass_type: 'Float 10mm Filo Lucido',
    seo_description: 'Arredo vetro roma'
  },

  // SICUREZZA
  {
    id: 'blindato-p6b-plus',
    name: 'Blindato Anti-Effrazione P6B',
    price: 420,
    unit: 'mq',
    category: 'sicurezza-blindati',
    glass_type: 'Stratificato 21mm Blindato Certificato',
    min_billing: 1.0,
    seo_description: 'Vetri blindati p6b roma prezzi'
  },
  {
    id: 'vetro-calpestabile',
    name: 'Vetro Calpestabile Strutturale',
    price: 550,
    unit: 'mq',
    category: 'sicurezza-blindati',
    glass_type: 'Triplo Stratificato 10+10+10 Temperato',
    min_billing: 0.5,
    seo_description: 'Pavimenti in vetro roma'
  },
  {
    id: 'parapetto-sicurezza',
    name: 'Parapetto in Vetro per Scale',
    price: 380,
    unit: 'mq',
    category: 'sicurezza-blindati',
    glass_type: 'Stratificato 8+8.2 Temperato PVB',
    min_billing: 1.5,
    seo_description: 'Parapetti vetro roma'
  }
];

export const INSTALLATION_BASE_FEE = 80;
export const EMERGENCY_SURCHARGE = 50;
