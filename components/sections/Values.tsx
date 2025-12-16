'use client';

// Section Valeurs
import { useTranslations } from 'next-intl';

export default function Values() {
  const t = useTranslations('home.values');

  // Replace SVG paths here to change icons
  const TransparencyIcon = () => (
    <svg
      aria-hidden="true"
      className="w-12 h-12 text-accent-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );

  const ExcellenceIcon = () => (
    <svg
      aria-hidden="true"
      className="w-12 h-12 text-accent-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m12 2 2.09 6.26L21 9.27l-4.5 3.91L17.82 20 12 16.9 6.18 20 7.5 13.18 3 9.27l6.91-1.01Z" />
    </svg>
  );

  const CommitmentIcon = () => (
    <svg
      aria-hidden="true"
      className="w-12 h-12 text-accent-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 21s-6-4.35-8-8.5C2 8 4.5 5 7.5 5A5 5 0 0 1 12 8a5 5 0 0 1 4.5-3c3 0 5.5 3 3.5 7.5-2 4.15-8 8.5-8 8.5Z" />
    </svg>
  );

  const values = [
    {
      title: t('transparency'),
      icon: <TransparencyIcon />,
      description: 'Transparence totale dans nos transactions et communications',
    },
    {
      title: t('excellence'),
      icon: <ExcellenceIcon />,
      description: 'Recherche constante de l’excellence dans tous nos services',
    },
    {
      title: t('commitment'),
      icon: <CommitmentIcon />,
      description: 'Engagement fort envers le développement local et durable',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-800 mb-12">
          {t('title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-accent-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold text-primary-800 mb-3">
                {value.title}
              </h3>
              <p className="text-primary-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


