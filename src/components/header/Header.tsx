'use client';

import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {NavLinks} from './NavLinks';
import {SocialIcons} from './SocialIcons';
import {LanguageSwitcher} from './LanguageSwitcher';

export function Header() {
  const t = useTranslations('Nav');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <motion.header
      initial={reduce ? false : {y: -20, opacity: 0}}
      animate={reduce ? false : {y: 0, opacity: 1}}
      transition={{duration: 0.5}}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-border bg-canvas/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
        <a href="#" onClick={() => setOpen(false)} className="font-display text-sm text-ink">
          zidan
        </a>
        <div className="flex items-center gap-4 md:gap-6">
          <NavLinks variant="desktop" />
          <SocialIcons className="hidden md:flex" />
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            className="text-ink-muted transition-colors hover:text-ink md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{height: 0, opacity: 0}}
            animate={{height: 'auto', opacity: 1}}
            exit={{height: 0, opacity: 0}}
            transition={{duration: 0.25, ease: 'easeOut'}}
            className="overflow-hidden border-b border-border bg-canvas/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-6">
              <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
              <SocialIcons />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
