import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : smoothScaleX,
      }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-1 origin-left bg-lime shadow-[0_0_12px_rgba(255,196,54,0.65)]"
    />
  );
}
