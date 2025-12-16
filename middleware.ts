// Middleware pour gérer les langues et la redirection
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // Liste des locales supportées
  locales: ['fr', 'en'],
  // Locale par défaut
  defaultLocale: 'fr',
  // Préfixe de locale (as-needed = pas de préfixe pour la locale par défaut)
  localePrefix: 'as-needed'
});

export const config = {
  // Matcher pour les routes à traiter
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};

