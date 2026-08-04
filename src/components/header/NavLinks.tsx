'use client';

import {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';

export const NAV_SECTIONS = ['about', 'skills', 'experience', 'projects'] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number];

export function NavLinks({
  variant,
  onNavigate
}: {
  variant: 'desktop' | 'mobile';
  onNavigate?: () => void;
}) {
  const t = useTranslations('Nav');
  const [active, setActive] = useState<NavSectionId | null>(null);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as NavSectionId);
          }
        }
      },
      {rootMargin: '-40% 0px -55% 0px'}
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const className =
    variant === 'desktop'
      ? 'hidden items-center gap-5 font-mono text-xs uppercase tracking-wide text-ink-muted md:flex'
      : 'flex flex-col gap-5 font-mono text-xs uppercase tracking-wide text-ink-muted';

  return (
    <nav className={className}>
      {NAV_SECTIONS.map((key) => (
        <a
          key={key}
          href={`#${key}`}
          onClick={onNavigate}
          className={`transition-colors hover:text-ink ${
            active === key ? 'text-ink' : ''
          }`}
        >
          {t(key)}
        </a>
      ))}
    </nav>
  );
}
