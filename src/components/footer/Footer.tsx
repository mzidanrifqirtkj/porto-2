import {useTranslations} from 'next-intl';
import {SocialIcons} from '@/components/header/SocialIcons';

export function Footer() {
  const t = useTranslations('Footer');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-ink-muted">{t('copyright', {year})}</p>
        <SocialIcons />
      </div>
    </footer>
  );
}
