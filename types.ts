
// Fix: Import React to resolve the 'React' namespace error
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  advantages: string; // Testo descrittivo sui vantaggi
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
  glass_type: string; 
  min_billing?: number; 
  difficulty_multiplier?: number; 
  seo_description: string; 
}

export interface QuoteRequest {
  clientName: string;
  serviceId: string;
  width: number;
  height: number;
  installRequested: boolean;
  emergencyRequested: boolean;
}
