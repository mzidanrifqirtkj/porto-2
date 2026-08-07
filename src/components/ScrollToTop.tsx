'use client';

import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {ArrowUp} from 'lucide-react';
import {useTranslations} from 'next-intl';

export function ScrollToTop() {
  const t = useTranslations('ScrollToTop');
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#"
          aria-label={t('backToTop')}
          initial={reduce ? false : {opacity: 0, scale: 0.8}}
          animate={{opacity: 1, scale: 1}}
          exit={{opacity: 0, scale: 0.8}}
          transition={{duration: 0.2}}
          className="fixed bottom-6 right-6 z-40 rounded-full border border-border bg-surface p-3 text-ink-muted transition-colors hover:border-ink-muted hover:text-ink"
        >
          <ArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
