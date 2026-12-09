import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { useEffect } from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';
import { SocialBrandLogo } from '../ui/BrandLogo';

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
  const { locale, openResumeModal } = usePortfolioUI();
  const isEn = locale === 'en';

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
          className="mx-3.5 mt-2.5 max-h-[82vh] overflow-y-auto rounded-3xl border border-white/20 bg-[#0B1D33]/96 p-5 text-white shadow-2xl backdrop-blur-xl sm:mx-6 sm:p-6 lg:hidden"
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
                    className="group flex items-center justify-between py-3 text-white transition-colors hover:text-lime"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-lime tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-display text-base font-bold tracking-tight sm:text-lg">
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

          {/* Mobile Quick Actions (Contact & Resume) */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                onNavigateSection('contact', '/#contact');
                onClose(false);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-lime px-4 py-2.5 text-xs font-extrabold text-blueprint-ink shadow-sm"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{isEn ? 'Contact Me' : 'Hubungi Saya'}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose(false);
                openResumeModal();
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white"
            >
              <FileText aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
              <span>{isEn ? 'View CV' : 'Lihat CV'}</span>
            </button>
          </div>

          {/* Mobile Social Quick Icons Row (replaces desktop SocialDock on phones) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-white/80">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-lime"
              />
              <span>
                {isEn
                  ? (profile.availabilityEn ?? profile.availability)
                  : profile.availability}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {contactInfo.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 transition-colors hover:border-lime"
                >
                  <SocialBrandLogo
                    label={social.label}
                    logoUrl={social.logoUrl}
                    className="h-5 w-5 rounded-md bg-white p-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
