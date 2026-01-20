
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
    description: 'Sistemi VEPA e vetrate panoramiche scorrevoli senza profili verticali.',
    advantages: "Vuoi goderti il balcone anche quando piove o tira vento forte? Le nostre vetrate VEPA sono la soluzione definitiva per chi vive a Roma. Praticamente ti regalano una stanza in più senza dover chiedere permessi al comune o fare scartoffie infinite. Sono trasparenti al 100%, quindi la vista resta uno spettacolo e non perdi neanche un raggio di sole. In inverno tengono il calore dentro, facendoti risparmiare un bel po' sulla bolletta del riscaldamento. E se c'è rumore fuori? Addio disturbo, il silenzio in casa è finalmente assicurato. Si puliscono in un attimo perché i vetri scorrono che è un piacere e puoi raggiungerli facilmente. Sono sicure, resistenti e danno quel tocco di classe che farà invidia a tutti i tuoi vicini. Non occupano spazio perché non hanno profili ingombranti che tolgono aria. Puoi aprirle completamente d'estate per far girare l'aria e chiuderle in un secondo se arriva un temporale. È come avere un outdoor che vive tutto l'anno, protetto da polvere e smog. Un investimento intelligente che aumenta subito il valore commerciale della tua casa. Artigianato vero, montato con cura da chi questo lavoro lo ama davvero.",
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    icon: <Maximize size={32} />
  },
  {
    id: '2',
    title: 'Arredo e Interni',
    slug: 'arredo-interni',
    description: 'Specchi su misura, pareti divisorie in cristallo e box doccia di design.',
    advantages: "Rinnovare casa non deve per forza essere un incubo di polvere, muratori e calcinacci ovunque. Con i nostri specchi su misura e il cristallo di qualità, trasformi ogni stanza in un ambiente da rivista. Uno specchio ben piazzato raddoppia la luce naturale e fa sembrare il tuo salotto o l'ingresso molto più grande. I nostri box doccia non sono quelli standard che trovi nei brico, ma pezzi unici che non perdono una goccia d'acqua. Usiamo vetri con trattamenti speciali che respingono il calcare, così pulisci meno e ti godi di più il relax. Le pareti in vetro dividono gli spazi in modo intelligente senza togliere il respiro della tua casa. Sono super resistenti e sicure, quindi niente paura se in casa ci sono bambini vivaci o animali. Danno una sensazione di pulizia, ordine e modernità che altri materiali pesanti non possono avere. Puoi scegliere finiture satinate, fumé o bronzate per avere quel tocco di privacy in più dove serve. Sono piccoli dettagli di lusso accessibile che cambiano completamente l'atmosfera di un appartamento. È il segreto per dare valore a una casa con poco sforzo ma molta resa estetica. Artigianato romano doc, fatto su misura per le tue esigenze e i tuoi gusti personali.",
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    icon: <Gem size={32} />
  },
  {
    id: '3',
    title: 'Infissi e Pareti',
    slug: 'infissi-pareti',
    description: 'Serramenti in alluminio e PVC con vetri termici a basso emissivo.',
    advantages: "Stanco di sentire il freddo che entra dagli spifferi o il rumore costante del traffico romano? Cambiare gli infissi è il miglior regalo che puoi fare al tuo portafoglio e alla tua tranquillità mentale. I nostri serramenti in PVC e alluminio a taglio termico bloccano fuori il gelo e mantengono il fresco d'estate. Vedrai la bolletta del gas scendere drasticamente fin dal primo mese di utilizzo dei nuovi vetri. Il silenzio che otterrai una volta chiusa la finestra è quasi magico: niente più clacson o schiamazzi. Le finestre sono leggerissime da manovrare ma solide come una cassaforte quando le chiudi la sera. Il design è minimale e moderno, quindi entra molta più luce naturale rispetto ai vecchi telai pesanti in legno. Non hanno bisogno di manutenzione continua, basta una passata veloce di straccio ogni tanto. Sono tutti certificati per farti avere le detrazioni fiscali previste dalla legge senza brutte sorprese. La sicurezza è al top grazie a ferramenta di ultima generazione che scoraggia i malintenzionati. Installiamo tutto noi con una squadra pulita e veloce, cercando di non darti disturbo in casa. Un lavoro fatto bene una volta sola, che ti cambia radicalmente la qualità della vita quotidiana. Scegli la durata e il risparmio garantito da anni di esperienza sul campo.",
    image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&w=800&q=80',
    icon: <Grid size={32} />
  },
  {
    id: '4',
    title: 'Vetri di Sicurezza',
    slug: 'vetri-sicurezza',
    description: 'Cristalli antisfondamento, vetri blindati e stratificati certificati.',
    advantages: "Dormire sonni tranquilli con la tua famiglia non ha prezzo, ma noi ti aiutiamo a farlo con stile. I nostri vetri antisfondamento e blindati sono invisibili ad occhio nudo ma duri come la roccia vera. Proteggono i tuoi cari e i tuoi beni più preziosi senza farti sentire chiuso in una prigione con le grate. Sono certificati contro i tentativi di effrazione più ostinati, così i ladri cambiano subito strada quando li vedono. Oltre alla sicurezza pura, questi vetri speciali sono ottimi anche per isolare la casa dal freddo. Sono la scelta perfetta per i negozi che vogliono restare belli in vetrina senza rinunciare alla massima protezione. Non si ingialliscono mai con il sole forte e restano brillanti e trasparenti per tantissimi anni. Se malauguratamente un sasso li colpisce, non esplodono in mille pezzi ma restano compatti e sicuri. Danno una sensazione di solidità incredibile a tutta la struttura della tua abitazione o del tuo ufficio. È un investimento sulla tua serenità quotidiana e su quella delle persone che ami di più. Qualità artigianale che rispetta rigorosamente tutte le normative europee di sicurezza più severe. Perché la sicurezza è un diritto fondamentale, ma con noi diventa anche un piacere estetico per gli occhi. Affidati a chi mette la tua protezione al primo posto, con soluzioni tecniche all'avanguardia.",
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    icon: <Lock size={32} />
  }
];

export const PROJECTS: Project[] = [
  { id: 1, title: 'Attico Parioli', category: 'Vetrate Panoramiche', description: 'Installazione sistema VEPA scorrevole su terrazzo curvo.', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Showroom Centro', category: 'Infissi e Pareti', description: 'Pareti divisorie in vetro fumé con profili minimali neri.', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Villa Eur', category: 'Arredo e Interni', description: 'Specchi retroilluminati LED e box doccia a tutta altezza.', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Ufficio Prati', category: 'Vetri di Sicurezza', description: 'Sostituzione vetrina blindata antieffrazione classe P6B.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' }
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
  "Talenti",
  "Trieste",
  "Appio Latino",
  "Aventino",
  "Balduina",
  "Fleming",
  "Camilluccia",
  "Ludovisi"
];

export const PRICE_LIST: PriceItem[] = [
  // VETRATE PANORAMICHE
  {
    id: 'vepa-10',
    name: 'Vetrata VEPA 10mm',
    price: 280,
    unit: 'mq',
    category: 'vetrate-panoramiche',
    glass_type: 'Temperato Termico 10mm',
    min_billing: 2.0,
    seo_description: 'Vetrata panoramica standard'
  },
  {
    id: 'vepa-12',
    name: 'Vetrata VEPA 12mm Premium',
    price: 340,
    unit: 'mq',
    category: 'vetrate-panoramiche',
    glass_type: 'Temperato Extra Chiaro 12mm',
    min_billing: 2.0,
    seo_description: 'Vetrata panoramica alta resistenza'
  },
  {
    id: 'vepa-strat',
    name: 'Vetrata VEPA Stratificata',
    price: 410,
    unit: 'mq',
    category: 'vetrate-panoramiche',
    glass_type: 'Stratificato 5+5.1 Acustico',
    min_billing: 2.0,
    seo_description: 'Vetrata panoramica acustica'
  },

  // SPECCHI E ARREDO
  {
    id: 'specchio-std',
    name: 'Specchio Molato Standard',
    price: 120,
    unit: 'mq',
    category: 'specchi-arredo',
    glass_type: 'Cristallo Argento 6mm',
    min_billing: 0.5,
    seo_description: 'Specchio su misura roma'
  },
  {
    id: 'specchio-led-lux',
    name: 'Specchio LED Retroilluminato',
    price: 220,
    unit: 'mq',
    category: 'specchi-arredo',
    glass_type: 'Vetro 6mm + Impianto LED IP67',
    min_billing: 0.8,
    seo_description: 'Specchio design led roma'
  },
  {
    id: 'box-doccia-8',
    name: 'Box Doccia su Misura',
    price: 380,
    unit: 'mq',
    category: 'specchi-arredo',
    glass_type: 'Temperato 8mm Anticalcare',
    min_billing: 1.5,
    seo_description: 'Box doccia cristallo roma'
  },

  // INFISSI E PARETI
  {
    id: 'par-uff-mono',
    name: 'Parete Divisoria Monovetro',
    price: 240,
    unit: 'mq',
    category: 'infissi-pareti',
    glass_type: 'Temperato 10mm o 12mm',
    min_billing: 3.0,
    seo_description: 'Pareti vetro ufficio roma'
  },
  {
    id: 'inf-pvc-std',
    name: 'Infisso PVC A+ Termico',
    price: 320,
    unit: 'mq',
    category: 'infissi-pareti',
    glass_type: 'Basso Emissivo 4-16-4 Argon',
    min_billing: 1.2,
    seo_description: 'Infissi risparmio energetico'
  },
  {
    id: 'inf-all-top',
    name: 'Infisso Alluminio Taglio Termico',
    price: 490,
    unit: 'mq',
    category: 'infissi-pareti',
    glass_type: 'Triplo Vetro Selettivo 4S',
    min_billing: 1.2,
    seo_description: 'Serramenti lusso roma'
  },

  // SICUREZZA
  {
    id: 'blind-p6b',
    name: 'Vetro Blindato Antieffrazione',
    price: 550,
    unit: 'mq',
    category: 'sicurezza-blindati',
    glass_type: 'Stratificato Certificato P6B',
    min_billing: 1.0,
    seo_description: 'Vetri antisfondamento roma'
  },
  {
    id: 'anti-proiettile',
    name: 'Vetro Antiproiettile BR2',
    price: 890,
    unit: 'mq',
    category: 'sicurezza-blindati',
    glass_type: 'Blindato Multi-stratificato BR2-S',
    min_billing: 1.0,
    seo_description: 'Vetri alta sicurezza roma'
  }
];

export const INSTALLATION_BASE_FEE = 80;
export const EMERGENCY_SURCHARGE = 50;
