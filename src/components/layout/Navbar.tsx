import { ArrowUpRight, Command, MapPin, Menu, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { profile } from '../../data/profile';
import { useGsapMagnetic } from '../../hooks/useGsapMagnetic';
import { MobileMenu, type NavItem } from './MobileMenu';

const NAV_ITEMS: readonly NavItem[] = [
  { index: '01', label: 'Karya', sectionId: 'work', href: '/#work' },
  {
    index: '02',
    label: 'Tentang & Skill',
    sectionId: 'about',
    href: '/#about',
  },
  { index: '03', label: 'Kontak', sectionId: 'contact', href: '/#contact' },
] as const;

export function Navbar() {
  const [openOnPathname, setOpenOnPathname] = useState<string | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const hireCtaRef = useRef<HTMLAnchorElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { openCommandPalette } = usePortfolioUI();

  useGsapMagnetic(hireCtaRef, 0.26);

  const isMobileOpen = openOnPathname === location.pathname;

  const handleCloseMobileMenu = useCallback((restoreFocus = false) => {
    setOpenOnPathname(null);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        toggleButtonRef.current?.focus();
      });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string, href: string) => {
      if (location.pathname === '/') {
        const target = document.getElementById(sectionId);
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (target) {
          target.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
        window.history.pushState(null, '', `#${sectionId}`);
        return;
      }

      navigate(href);
    },
    [location.pathname, navigate],
  );

  return (
    <header className="sticky top-0 z-40 pt-3.5">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-blueprint-ink"
      >
        Lewati ke konten utama
      </a>

      {/* Non-template placement: Left Unified Navigation Island + Right Brand & Magnetic CTA Cluster */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          {/* Mobile Brand Capsule (visible on small screens) */}
          <Link
            to="/"
            onClick={() => setOpenOnPathname(null)}
            aria-label={`Beranda ${profile.name}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-blueprint-ink/85 p-1 shadow-lg backdrop-blur-md md:hidden"
          >
            <span className="rounded-full bg-white px-3 py-1 font-display text-xs font-extrabold tracking-tight text-blueprint">
              {profile.monogram}
            </span>
            <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[11px] font-bold tracking-tight text-blueprint-ink">
              DEV
            </span>
          </Link>

          {/* Desktop Left Navigation Capsule + Location Telemetry */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full border border-white/20 bg-blueprint-ink/85 p-1.5 shadow-lg backdrop-blur-md md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigateSection(item.sectionId, item.href);
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/90 transition-all duration-200 hover:bg-white/12 hover:text-lime"
              >
                <span className="font-mono text-[10px] text-lime tabular-nums">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            ))}

            <span
              aria-hidden="true"
              className="mx-1 hidden h-4 w-px bg-white/15 lg:inline-block"
            />
            <span className="hidden items-center gap-1.5 pr-3 pl-1 font-mono text-[11px] text-white/75 lg:inline-flex">
              <MapPin aria-hidden="true" className="h-3 w-3 text-lime" />
              <span>Bumiayu</span>
            </span>
          </nav>
        </div>

        {/* Desktop Right Brand Pill + Ctrl+K Trigger + Magnetic Signal-Amber CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Buka Command Palette (Ctrl+K)"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-blueprint-ink/85 px-3 py-2 font-mono text-[11px] font-semibold text-white/90 shadow-lg backdrop-blur-md transition-colors hover:border-lime hover:text-lime"
          >
            <Command aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
            <span>Ctrl+K</span>
          </button>

          <Link
            to="/"
            onClick={() => setOpenOnPathname(null)}
            aria-label={`Beranda ${profile.name}`}
            className="group inline-flex items-center gap-1 rounded-full border border-white/20 bg-blueprint-ink/85 p-1 shadow-lg backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="rounded-full bg-white px-3 py-1 font-display text-xs font-extrabold tracking-tight text-blueprint">
              {profile.monogram}
            </span>
            <span className="rounded-full bg-white/12 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-lime uppercase">
              FULLSTACK
            </span>
          </Link>

          <a
            ref={hireCtaRef}
            href="/#contact"
            onClick={(event) => {
              event.preventDefault();
              handleNavigateSection('contact', '/#contact');
            }}
            className="group inline-flex items-center gap-1.5 rounded-full border border-blueprint-ink/20 bg-lime px-4 py-2 text-xs font-extrabold text-blueprint-ink shadow-lg transition-colors duration-200 hover:bg-lime-hover"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-blueprint"
            />
            <span>Diskusi Proyek</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile Hamburger Capsule Button */}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() =>
            setOpenOnPathname((prev) =>
              prev === location.pathname ? null : location.pathname,
            )
          }
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-blueprint-ink/85 text-white shadow-lg backdrop-blur-md transition-colors hover:border-lime hover:text-lime md:hidden"
        >
          {isMobileOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      <MobileMenu
        isOpen={isMobileOpen}
        items={NAV_ITEMS}
        onClose={handleCloseMobileMenu}
        onNavigateSection={handleNavigateSection}
      />
    </header>
  );
}
