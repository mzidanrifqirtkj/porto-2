'use client';

import Image from 'next/image';
import {motion, useReducedMotion, type Variants} from 'framer-motion';
import {useLocale, useTranslations} from 'next-intl';
import {resolveCvHref, type Locale} from '@/lib/cv';
import {EMAIL} from '@/lib/social-links';

const container: Variants = {
  hidden: {},
  show: {
    transition: {staggerChildren: 0.12, delayChildren: 0.1}
  }
};

const item: Variants = {
  hidden: {opacity: 0, y: 12},
  show: {opacity: 1, y: 0, transition: {duration: 0.5, ease: 'easeOut'}}
};

export function Hero() {
  const t = useTranslations('Hero');
  const locale = useLocale() as Locale;
  const topSkills = t.raw('topSkills') as string[];
  const reduce = useReducedMotion();

  return (
    <section className="hero-glow relative px-6 pb-24 pt-40">
      <motion.div
        variants={container}
        initial={reduce ? false : 'hidden'}
        animate={reduce ? false : 'show'}
        className="mx-auto flex max-w-2xl flex-col items-start gap-5"
      >
        <motion.div variants={item} className="avatar-ring rounded-full p-[3px]">
          <div className="overflow-hidden rounded-full bg-canvas">
            <Image
              src="/images/hero.webp"
              alt={t('avatarAlt')}
              width={120}
              height={120}
              className="h-[120px] w-[120px] rounded-full object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.h1 variants={item} className="font-display text-4xl text-ink sm:text-5xl">
          {t('greeting', {name: t('name')})}
        </motion.h1>

        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-ink-muted"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
          {t('statusPill')}
        </motion.div>

        <motion.p variants={item} className="max-w-md font-body text-ink-muted">
          <span className="text-ink">{t('role')}</span> {t('description')}
        </motion.p>

        <motion.p variants={item} className="font-body text-ink-muted">
          {t('currentlyWorkingOnPrefix')}{' '}
          <strong className="font-medium text-ink">{t('currentProject')}</strong>{' '}
          {t('currentProjectSuffix')}
        </motion.p>

        <motion.p variants={item} className="font-mono text-sm text-ink-muted">
          {t('topSkillsLabel')} — {topSkills.join(' · ')}
        </motion.p>

        <motion.div variants={item} className="flex items-center gap-3 pt-2">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-ink px-5 py-2.5 font-body text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            {t('sayHello')}
          </a>
          <a
            href={resolveCvHref(locale)}
            download
            className="rounded-full border border-border px-5 py-2.5 font-body text-sm font-medium text-ink transition-colors hover:border-ink-muted"
          >
            {t('downloadCv')}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
