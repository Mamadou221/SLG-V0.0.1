// Page Immobilier
'use client';
import { useTranslations } from 'next-intl';
import ServiceCard from '@/components/ServiceCard';

export default function RealEstatePage() {
  const t = useTranslations('realEstate');

  const services = [
    {
      title: t('services.villas.title'),
      description: t('services.villas.description'),
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop',
    },
    {
      title: t('services.land.title'),
      description: t('services.land.description'),
      image: 'https://kalimogroup.com/wp-content/uploads/2025/05/1748101128550-900x450.jpg',
    },
    {
      title: t('services.management.title'),
      description: t('services.management.description'),
      image: 'https://kalimogroup.com/wp-content/uploads/2025/02/gestion-locative-senegal.jpeg',
    },
    {
      title: t('services.investment.title'),
      description: t('services.investment.description'),
      image: 'https://investinsenegal.sn/wp-content/uploads/2023/05/cheikh-tidiane-ndiaye-zLXKV5UV8F4-unsplash-1.jpg.webp',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-800 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-primary-600 mb-2 italic">
            {t('subtitle')}
          </p>
          <p className="text-lg text-primary-700 max-w-3xl mx-auto mt-6">
            {t('description')}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-800 mb-12">
            {t('services.title')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                image={service.image}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

