'use client';

import {motion, useReducedMotion} from 'framer-motion';
import type {ReactNode} from 'react';

interface AnimatedSectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export function AnimatedSection({id, className, children}: AnimatedSectionProps) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={reduce ? false : {opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.5, ease: 'easeOut'}}
    >
      {children}
    </motion.section>
  );
}
