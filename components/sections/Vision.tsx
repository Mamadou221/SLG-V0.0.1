'use client';

// Section Vision
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function Vision() {
  const t = useTranslations('home.vision');

  return (
    <section className="py-20 bg-gradient-to-l from-primary-50 to-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenu */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-6">
              {t('title')}
            </h2>
            <p className="text-lg text-primary-700 leading-relaxed">
              {t('content')}
            </p>
          </div>

          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop"
              alt="Vision"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}






