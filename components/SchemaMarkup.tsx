
import React from 'react';
import { PHONE_NUMBER, EMAIL, ADDRESS } from '../constants';

const SchemaMarkup: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Artigianidelvetroroma",
    "image": "https://www.artigianidelvetroroma.it/logo.png",
    "@id": "https://www.artigianidelvetroroma.it/",
    "url": "https://www.artigianidelvetroroma.it/",
    "telephone": `+39${PHONE_NUMBER}`,
    "email": EMAIL,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Via Tortoreto 6",
      "addressLocality": "Roma",
      "postalCode": "00132",
      "addressCountry": "IT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 41.8845,
      "longitude": 12.6732
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "areaServed": [
      {"@type": "City", "name": "Roma (Centro Storico)"},
      {"@type": "City", "name": "Roma (Zone entro GRA)"},
      {"@type": "City", "name": "Prati"},
      {"@type": "City", "name": "Eur"},
      {"@type": "City", "name": "Parioli"}
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default SchemaMarkup;
