import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useEffect } from 'react';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';

export interface NavItem {
  index: string;
  label: string;
  sectionId: string;
  href: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  items: readonly NavItem[];
  onClose: (restoreFocus?: boolean) => void;
  onNavigateSection: (sectionId: string, href: string) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MobileMenu({
  isOpen,
  items,
  onClose,
  onNavigateSection,
}: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id="mobile-navigation"
          role="region"
          aria-label="Menu navigasi mobile"
          initial={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
          }
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          className="mx-4 mt-2 rounded-3xl border border-white/20 bg-blueprint-ink/95 p-6 text-white shadow-2xl backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Navigasi utama mobile">
            <ul className="divide-y divide-white/10">
              {items.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigateSection(item.sectionId, item.href);
                      onClose(false);
                    }}
                    className="group flex items-center justify-between py-3.5 text-white transition-colors hover:text-lime"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-lime tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 text-xs">
            <div className="inline-flex items-center gap-2 font-mono text-white/80">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-lime"
              />
              <span>{profile.availability}</span>
            </div>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center gap-2 font-mono text-lime transition-opacity hover:opacity-85"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{contactInfo.email}</span>
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
