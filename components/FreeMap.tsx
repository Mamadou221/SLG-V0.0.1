'use client';

// Carte interactive OpenStreetMap avec Leaflet / react-leaflet
// - 100 % gratuit, aucune clé API
// - Compatible Next.js (App Router) via composant client

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { LatLngExpression } from 'leaflet';

// CSS Leaflet (autorisé car vient de node_modules)
import 'leaflet/dist/leaflet.css';

// Centre sur Dakar
const DAKAR_COORDS: LatLngExpression = [14.6937, -17.4441];

// Import dynamique de toute la carte pour éviter les erreurs SSR
const DynamicMap = dynamic(() => import('./FreeMapClient'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-xl border border-primary-200 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
      <p className="text-primary-700">Chargement de la carte...</p>
    </div>
  ),
});

export default function FreeMap() {
  return <DynamicMap />;
}




