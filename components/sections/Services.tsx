'use client';

// Section Services - Présentation des deux pôles d'activité
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';

export default function Services() {
  const t = useTranslations('home.services');
  const locale = useLocale();

  // Icons can be swapped by updating the SVG paths below
  const TradeIcon = () => (
    <svg
      aria-hidden="true"
      className="w-12 h-12 text-white"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 7h18M3 12h18M3 17h18" />
      <path d="M8 7v10" />
      <path d="M16 7v10" />
    </svg>
  );

  const RealEstateIcon = () => (
    <svg
      aria-hidden="true"
      className="w-12 h-12 text-white"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 11.5 12 5l9 6.5" />
      <path d="M5 10.5V19h14v-8.5" />
      <path d="M9 19v-5h6v5" />
    </svg>
  );

  const services = [
    {
      title: t('importExport.title'),
      description: t('importExport.description'),
      href: `/${locale}/import-export`,
      image: 'https://alycommodity.com/wp-content/uploads/2023/03/Societe-Aly-Commodity-12.webp', // Port de Dakar avec conteneurs
      icon: <TradeIcon />,
    },
    {
      title: t('realEstate.title'),
      description: t('realEstate.description'),
      href: `/${locale}/immobilier`,
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80', // Immobilier moderne au Sénégal
      icon: <RealEstateIcon />,
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-800 mb-12">
          {t('title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-primary-100"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">{service.icon}</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary-800 mb-3 group-hover:text-accent-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-primary-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 text-accent-600 font-semibold group-hover:translate-x-2 transition-transform inline-flex items-center">
                  En savoir plus →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


