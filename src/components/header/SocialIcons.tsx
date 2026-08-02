import {useTranslations} from 'next-intl';
import {LinkedinIcon} from '@/components/shared/icons/LinkedinIcon';
import {GithubIcon} from '@/components/shared/icons/GithubIcon';
import {SOCIAL_LINKS} from '@/lib/social-links';

export function SocialIcons({className}: {className?: string}) {
  const t = useTranslations('Social');

  return (
    <div className={`flex items-center gap-4 ${className ?? ''}`}>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('linkedin')}
        className="text-ink-muted transition-colors hover:text-ink"
      >
        <LinkedinIcon size={16} />
      </a>
      <a
        href={SOCIAL_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('github')}
        className="text-ink-muted transition-colors hover:text-ink"
      >
        <GithubIcon size={16} />
      </a>
    </div>
  );
}
