'use client';

import {motion, useReducedMotion, type Variants} from 'framer-motion';
import {useTranslations} from 'next-intl';
import type {ProjectItem} from '@/lib/content-types';
import {AnimatedSection} from '@/components/shared/AnimatedSection';
import {SectionEyebrow} from '@/components/shared/SectionEyebrow';
import {ProjectCard} from './ProjectCard';

const container: Variants = {
  hidden: {},
  show: {transition: {staggerChildren: 0.1}}
};

const item: Variants = {
  hidden: {opacity: 0, y: 16},
  show: {opacity: 1, y: 0, transition: {duration: 0.4, ease: 'easeOut'}}
};

export function Projects() {
  const t = useTranslations('Projects');
  const items = t.raw('items') as ProjectItem[];
  const reduce = useReducedMotion();

  return (
    <AnimatedSection id="projects" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <SectionEyebrow>{t('eyebrow')}</SectionEyebrow>
        <h2 className="mb-6 font-display text-2xl text-ink">{t('heading')}</h2>
        <motion.div
          variants={container}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{once: true, amount: 0.15}}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {items.map((project) => (
            <motion.div key={project.title} variants={item}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
