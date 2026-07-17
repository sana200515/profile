




import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin gradient bar fixed to the top showing reading/scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent"
      aria-hidden="true" />);


}