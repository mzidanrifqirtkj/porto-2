'use client';

import {useEffect, useState} from 'react';
import {motion} from 'framer-motion';
import {NavLinks} from './NavLinks';
import {SocialIcons} from './SocialIcons';
import {LanguageSwitcher} from './LanguageSwitcher';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{y: -20, opacity: 0}}
      animate={{y: 0, opacity: 1}}
      transition={{duration: 0.5}}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-border bg-canvas/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-sm text-ink">
          zidan
        </a>
        <div className="flex items-center gap-6">
          <NavLinks />
          <SocialIcons />
          <LanguageSwitcher />
        </div>
      </div>
    </motion.header>
  );
}
