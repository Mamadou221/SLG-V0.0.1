'use client';

// Composant carte Google Maps
// Note: Pour activer la carte interactive, vous devez :
// 1. Obtenir une clé API Google Maps (https://console.cloud.google.com/)
// 2. Créer un fichier .env.local avec: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=votre_cle
// 3. Décommenter le code de l'iframe ci-dessous

export default function ContactMap() {
  // Adresse principale utilisée pour la carte (modifiez ici si l'adresse change)
  const address = '11 rue Malan, Immeuble Electra 2, Dakar';
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const encodedAddress = encodeURIComponent(address);

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-xl border border-primary-200 relative">
      {apiKey ? (
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}&zoom=15`}
        />
      ) : (
        // Affichage par défaut sans API key
        <div className="w-full h-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
          <div className="text-center text-primary-700 p-8">
            <svg
              aria-hidden="true"
              className="w-12 h-12 text-accent-700 mx-auto mb-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 22s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" />
              <circle cx="12" cy="11" r="3" />
            </svg>
            <p className="text-2xl font-bold mb-2">{address}</p>
            <p className="text-sm text-primary-600 max-w-md">
              Pour activer la carte interactive, ajoutez votre clé API Google Maps
              dans le fichier .env.local
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-accent-600 hover:text-accent-700 font-semibold"
            >
              Ouvrir dans Google Maps →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

