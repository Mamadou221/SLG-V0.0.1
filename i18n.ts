// Configuration i18n pour next-intl (fichier utilisé par le plugin dans next.config.js)
import { getRequestConfig } from 'next-intl/server';

// Langues supportées
export const locales = ['fr', 'en'] as const;
export type AppLocale = (typeof locales)[number];

// Langue par défaut : français
export const defaultLocale: AppLocale = 'fr';

export default getRequestConfig(async ({ locale }) => {
  return {
    messages: (await import(`./messages/${locale}.json`)).default
  };
});
