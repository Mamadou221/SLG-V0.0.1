// Layout racine requis par Next.js App Router
// Ce layout minimal enveloppe toute l'application
// Le vrai layout avec i18n se trouve dans app/[locale]/layout.tsx
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SunuLink Global - Connecter les marchés, bâtir l\'avenir',
  description: 'Votre partenaire de confiance dans le commerce international et l\'immobilier au Sénégal',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Obtenir la locale actuelle pour l'attribut lang
  const locale = await getLocale();
  
  // Layout racine avec <html> et <body> requis par Next.js
  // Le layout [locale] gère le contenu i18n sans ces balises
  return (
    <html lang={locale}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

