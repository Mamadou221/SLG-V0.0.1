// Configuration pour la gestion des langues (FR/ENG)
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

