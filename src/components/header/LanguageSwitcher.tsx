'use client';

import {useLocale, useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {usePathname, useRouter} from '@/i18n/navigation';

const locales = ['en', 'id'] as const;

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('LanguageSwitcher');
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="relative flex items-center rounded-full border border-border bg-surface p-1 font-mono text-xs">
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => router.replace(pathname, {locale: loc})}
          className={`relative z-10 rounded-full px-2.5 py-1 transition-colors ${
            locale === loc ? 'text-canvas' : 'text-ink-muted hover:text-ink'
          }`}
        >
          {loc === locale && (
            <motion.span
              layoutId="language-switcher-indicator"
              className="absolute inset-0 -z-10 rounded-full bg-ink"
              transition={{type: 'spring', stiffness: 300, damping: 30}}
            />
          )}
          {t(loc)}
        </button>
      ))}
    </div>
  );
}
