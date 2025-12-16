'use client';

// Composant pour changer de langue (FR/ENG)
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { locales } from '@/lib/i18n';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    // On travaille toujours sur les segments pour éviter les remplacements hasardeux
    const segments = pathname.split('/');
    const maybeLocale = segments[1];
    const hasLocale = locales.includes(maybeLocale as (typeof locales)[number]);

    // On enlève la locale actuelle (si présente) et on garde le "reste" du chemin
    const rest = hasLocale ? segments.slice(2).join('/') : segments.slice(1).join('/');

    // Dans ce projet, TOUTES les langues (y compris fr) sont préfixées dans l'URL : /fr/... ou /en/...
    const newPath =
      rest && rest.length > 0 ? `/${newLocale}/${rest}` : `/${newLocale}`;

    router.push(newPath);
  };

  return (
    <div className="flex items-center space-x-2 border-l border-primary-200 pl-4 ml-4">
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            locale === loc
              ? 'bg-accent-600 text-white'
              : 'text-primary-600 hover:bg-primary-100'
          }`}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

