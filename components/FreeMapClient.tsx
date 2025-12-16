'use client';

// Composant client pour la carte Leaflet (séparé pour éviter les erreurs SSR)
import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import L from 'leaflet';

// Fix des icônes Leaflet sous Next.js
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Centre sur Dakar
const DAKAR_COORDS: LatLngExpression = [14.6937, -17.4441];

export default function FreeMapClient() {
  useEffect(() => {
    // Appliquer le fix des icônes uniquement côté client
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: markerIcon2x.src ?? markerIcon2x,
      iconUrl: markerIcon.src ?? markerIcon,
      shadowUrl: markerShadow.src ?? markerShadow,
    });
  }, []);

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-xl border border-primary-200">
      <MapContainer
        center={DAKAR_COORDS}
        zoom={15}
        scrollWheelZoom={false}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Tuiles OpenStreetMap gratuites */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Marqueur sur l'adresse de SunuLink Global */}
        <Marker position={DAKAR_COORDS}>
          <Popup>SunuLink Global – Immeuble Electra 2, Dakar</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

