import {useTranslations} from 'next-intl';
import type {SkillCategory} from '@/lib/content-types';
import {AnimatedSection} from '@/components/shared/AnimatedSection';
import {SectionEyebrow} from '@/components/shared/SectionEyebrow';
import {SkillCard} from './SkillCard';

export function Skills() {
  const t = useTranslations('Skills');
  const categories = t.raw('categories') as SkillCategory[];

  return (
    <AnimatedSection id="skills" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <SectionEyebrow>{t('eyebrow')}</SectionEyebrow>
        <h2 className="mb-6 font-display text-2xl text-ink">{t('heading')}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <SkillCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
