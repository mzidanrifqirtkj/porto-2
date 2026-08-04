import {useTranslations} from 'next-intl';
import {AnimatedSection} from '@/components/shared/AnimatedSection';
import {SectionEyebrow} from '@/components/shared/SectionEyebrow';

export function About() {
  const t = useTranslations('About');

  return (
    <AnimatedSection id="about" className="scroll-mt-24 bg-surface/20 px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <SectionEyebrow>{t('eyebrow')}</SectionEyebrow>
        <h2 className="mb-4 font-display text-2xl text-ink">{t('heading')}</h2>
        <p className="max-w-xl font-body leading-relaxed text-ink-muted">{t('paragraph')}</p>
      </div>
    </AnimatedSection>
  );
}
