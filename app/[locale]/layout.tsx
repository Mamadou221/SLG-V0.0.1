// Layout avec support i18n pour les pages localisées
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'SunuLink Global - Connecter les marchés, bâtir l\'avenir',
  description: 'Votre partenaire de confiance dans le commerce international et l\'immobilier au Sénégal',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Vérifier que la locale est valide
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Activer le rendu statique pour cette locale
  setRequestLocale(locale);

  // Charger les messages de traduction
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}

