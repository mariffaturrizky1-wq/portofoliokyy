import { useEffect, type RefObject } from 'react';
import { ensureGsapPlugins, isReducedMotionPreferred } from '../utils/gsapSetup';

/**
 * Adds a tactile GSAP quickTo magnetic cursor pull to interactive pills/buttons,
 * snapping back with a subtle elastic rebound on pointer leave.
 */
export function useGsapMagnetic<T extends HTMLElement>(
  elementRef: RefObject<T | null>,
  strength = 0.28,
): void {
  useEffect(() => {
    const el = elementRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const xTo = gsap.quickTo(el, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(el, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    });

    const handleMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handleLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)',
        overwrite: 'auto',
      });
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [elementRef, strength]);
}
