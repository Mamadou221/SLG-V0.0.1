// Page Contact avec formulaire et carte
'use client';
import { useTranslations } from 'next-intl';
import ContactForm from '@/components/ContactForm';
import FreeMap from '@/components/FreeMap';

export default function ContactPage() {
  const t = useTranslations('contact');

  // Icon paths can be updated if you want a different style later
  const PinIcon = () => (
    <svg className="w-6 h-6 text-accent-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" />
      <circle cx="12" cy="11" r="3" />
    </svg>
  );

  const PhoneIcon = () => (
    <svg className="w-6 h-6 text-accent-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );

  const MailIcon = () => (
    <svg className="w-6 h-6 text-accent-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-800 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-primary-600">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire de contact */}
            <div>
              <ContactForm />
            </div>

            {/* Informations de contact */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-6">
                {t('info.address')}
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-4">
                  <PinIcon />
                  <div>
                    <p className="font-semibold text-primary-800">Siège</p>
                    <p className="text-primary-600">11 rue Malan, Immeuble Electra 2, Dakar</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <PhoneIcon />
                  <div>
                    <p className="font-semibold text-primary-800">{t('info.phone')}</p>
                    <a
                      href="tel:+33783397062"
                      className="text-accent-600 hover:text-accent-700"
                    >
                      +33 7 83 39 70 62
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MailIcon />
                  <div>
                    <p className="font-semibold text-primary-800">{t('info.email')}</p>
                    <a
                      href="mailto:contact@sunulinkglobal.com"
                      className="text-accent-600 hover:text-accent-700"
                    >
                      contact@sunulinkglobal.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Bouton WhatsApp */}
              <a
                href="https://wa.me/33783397062"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>{t('info.whatsapp')}</span>
              </a>
            </div>
          </div>

          {/* Carte OpenStreetMap + lien externe */}
          <div className="mt-12 space-y-4">
            <p className="text-primary-700">
              Voir sur OpenStreetMap :{' '}
              <a
                href="https://www.openstreetmap.org/?mlat=14.6937&mlon=-17.4441#map=16/14.6937/-17.4441"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-600 hover:text-accent-700 font-semibold underline underline-offset-2"
              >
                Ouvrir la carte
              </a>
            </p>
            <FreeMap />
          </div>
        </div>
      </section>
    </div>
  );
}

