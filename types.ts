
// Fix: Import React to resolve the 'React' namespace error
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  slug: string;
  fullContent?: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface PriceItem {
  id: string;
  name: string;
  price: number;
  unit: 'mq' | 'fixed';
  category: string;
  glass_type: string; // Nuova specifica tecnica del vetro
  min_billing?: number; // Minimo mq fatturabili (es. 0.50)
  difficulty_multiplier?: number; // Moltiplicatore per installazioni complesse
  seo_description: string; // Descrizione ottimizzata
}

export interface QuoteRequest {
  clientName: string;
  serviceId: string;
  width: number;
  height: number;
  installRequested: boolean;
  emergencyRequested: boolean;
}
