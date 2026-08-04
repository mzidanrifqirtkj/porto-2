'use client';

import {motion, useReducedMotion, type Variants} from 'framer-motion';
import {useTranslations} from 'next-intl';
import type {ExperienceRole} from '@/lib/content-types';
import {AnimatedSection} from '@/components/shared/AnimatedSection';
import {SectionEyebrow} from '@/components/shared/SectionEyebrow';
import {ExperienceCard} from './ExperienceCard';

const container: Variants = {
  hidden: {},
  show: {transition: {staggerChildren: 0.15}}
};

const item: Variants = {
  hidden: {opacity: 0, y: 16},
  show: {opacity: 1, y: 0, transition: {duration: 0.4, ease: 'easeOut'}}
};

export function Experience() {
  const t = useTranslations('Experience');
  const roles = t.raw('roles') as ExperienceRole[];
  const reduce = useReducedMotion();

  return (
    <AnimatedSection id="experience" className="scroll-mt-24 bg-surface/20 px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <SectionEyebrow>{t('eyebrow')}</SectionEyebrow>
        <h2 className="mb-6 font-display text-2xl text-ink">{t('heading')}</h2>
        <motion.div
          variants={container}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{once: true, amount: 0.15}}
          className="flex flex-col gap-10"
        >
          {roles.map((role) => (
            <motion.div key={`${role.company}-${role.dateRange}`} variants={item}>
              <ExperienceCard role={role} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
