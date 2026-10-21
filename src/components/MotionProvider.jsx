'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

/**
 * Charge uniquement les fonctionnalités d'animation nécessaires (~30 Ko)
 * au lieu du bundle framer-motion complet (~120 Ko).
 * Les composants utilisent `m` (et non `motion`) pour en bénéficier.
 */
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  );
}
