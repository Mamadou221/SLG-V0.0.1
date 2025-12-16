'use client';

// Section Call to Action
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function CTA() {
  const t = useTranslations('home.ctaSection');
  const locale = useLocale();

  // Simple chat icon (replace path here if you want another icon)
  const ChatIcon = () => (
    <svg
      aria-hidden="true"
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5Z" />
    </svg>
  );

  return (
    <section className="py-20 bg-primary-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          {t('title')}
        </h2>
        <p className="text-xl text-primary-200 mb-8">
          {t('description')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/${locale}/contact`}
            className="bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-700 transition-colors shadow-lg hover:shadow-xl"
          >
            {t('contact')}
          </Link>
          <a
            href="https://wa.me/33783397062"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
          >
            <ChatIcon />
            <span>{t('whatsapp')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}


