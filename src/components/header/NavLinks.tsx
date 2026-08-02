import {useTranslations} from 'next-intl';

const sections = ['about', 'skills', 'experience', 'projects'] as const;

export function NavLinks() {
  const t = useTranslations('Nav');

  return (
    <nav className="hidden items-center gap-5 font-mono text-xs uppercase tracking-wide text-ink-muted sm:flex">
      {sections.map((key) => (
        <a key={key} href={`#${key}`} className="transition-colors hover:text-ink">
          {t(key)}
        </a>
      ))}
    </nav>
  );
}
