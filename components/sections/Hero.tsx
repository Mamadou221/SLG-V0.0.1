'use client';

// Section Hero - Première impression visuelle
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  const t = useTranslations('home');
  const locale = useLocale();

  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-accent-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenu texte */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-800 mb-6">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl text-primary-600 mb-4 font-medium">
              {t('subtitle')}
            </p>
            <p className="text-lg text-primary-600 mb-8 leading-relaxed">
              {t('description')}
            </p>
            <Link
          href={`/${locale}#services`}
              className="inline-block bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-700 transition-colors shadow-lg hover:shadow-xl"
            >
              {t('cta')}
            </Link>
          </div>

          {/* Image Hero */}
          <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
            {/* Image héroïque principale (remplacez l'URL ci-dessous pour changer la photo) */}
            <Image
              src="https://investinsenegal.sn/wp-content/uploads/2023/09/Forum-Invest-In-Senegal.jpg"
              alt="Skyline moderne de Dakar"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}


