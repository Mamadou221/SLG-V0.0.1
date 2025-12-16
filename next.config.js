/** @type {import('next').NextConfig} */
const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig = {
  // Configuration pour les images
  images: {
    // Autoriser les domaines distants utilisés pour <Image />
    // Ajoute ici tout nouveau domaine si tu colles une URL d'image externe.
    domains: [
      'images.unsplash.com',
      'via.placeholder.com',
      'kalimogroup.com', // pour https://kalimogroup.com/...
      'www.mlds-patrimoine.fr', // pour https://www.mlds-patrimoine.fr/...
      'investinsenegal.sn', // pour https://investinsenegal.sn/...
      'gpc-logistics.fr', // pour https://gpc-logistics.fr/...
      'alycommodity.com', // pour https://alycommodity.com/...
      
    ],
  },
}

module.exports = withNextIntl(nextConfig);

