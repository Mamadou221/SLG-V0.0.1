'use client';

// Section Mission
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function Mission() {
  const t = useTranslations('home.mission');

  return (
    <section className="py-20 bg-gradient-to-r from-primary-50 to-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl order-2 lg:order-1">
            {/* Visuel mission (remplacez l'URL pour changer l'image) */}
            <Image
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
              alt="Quartier d'affaires à Dakar"
              fill
              className="object-cover"
            />
          </div>

          {/* Contenu */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-6">
              {t('title')}
            </h2>
            <p className="text-lg text-primary-700 leading-relaxed">
              {t('content')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


