import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { profile } from '../../data/profile';
import { useGsapMagnetic } from '../../hooks/useGsapMagnetic';
import { MobileMenu, type NavItem } from './MobileMenu';

function FlagIcon({ code }: { code: 'en' | 'id' }) {
  if (code === 'id') {
    return (
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15"
      >
        <rect width="16" height="8" fill="#E11D48" />
        <rect y="8" width="16" height="8" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15"
    >
      <rect width="16" height="16" fill="#FFFFFF" />
      <rect y="0" width="16" height="2.3" fill="#DC2626" />
      <rect y="4.5" width="16" height="2.3" fill="#DC2626" />
      <rect y="9.1" width="16" height="2.3" fill="#DC2626" />
      <rect y="13.7" width="16" height="2.3" fill="#DC2626" />
      <rect width="7.8" height="9" fill="#1D4ED8" />
    </svg>
  );
}

export function Navbar() {
  const [openOnPathname, setOpenOnPathname] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const hireCtaRef = useRef<HTMLAnchorElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { locale, setLocale } = usePortfolioUI();

  useGsapMagnetic(hireCtaRef, 0.22);

  const isEn = locale === 'en';

  const navItems = useMemo<readonly NavItem[]>(
    () => [
      {
        index: '01',
        label: isEn ? 'Home' : 'Beranda',
        sectionId: 'home',
        href: '/#home',
      },
      {
        index: '02',
        label: isEn ? 'Skills' : 'Skill',
        sectionId: 'skills',
        href: '/#skills',
      },
      {
        index: '03',
        label: isEn ? 'Projects' : 'Proyek',
        sectionId: 'work',
        href: '/#work',
      },
      {
        index: '04',
        label: isEn ? 'Why Me' : 'Keunggulan',
        sectionId: 'value',
        href: '/#value',
      },
      {
        index: '05',
        label: isEn ? 'About' : 'Tentang',
        sectionId: 'about',
        href: '/#about',
      },
      {
        index: '06',
        label: isEn ? 'Experience' : 'Pengalaman',
        sectionId: 'experience',
        href: '/#experience',
      },
    ],
    [isEn],
  );

  const isMobileOpen = openOnPathname === location.pathname;

  // Scroll-spy tracking all sections including 'contact' so bottom scroll never snaps back to 'home'
  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    const trackedIds = [...navItems.map((i) => i.sectionId), 'contact'];

    const updateActiveFromScroll = () => {
      if (window.scrollY < 140) {
        setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      const probeY = window.innerHeight * 0.4;
      let matched = '';

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= 80) {
          matched = id;
        }
      }

      if (matched) {
        setActiveSection((prev) => (prev === matched ? prev : matched));
      }
    };

    window.addEventListener('scroll', updateActiveFromScroll, {
      passive: true,
    });
    const raf = window.requestAnimationFrame(updateActiveFromScroll);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updateActiveFromScroll);
    };
  }, [location.pathname, navItems]);

  const resolvedActiveSection =
    location.pathname.startsWith('/projects/') ? 'work' : activeSection;
  const isContactActive =
    location.pathname === '/' && resolvedActiveSection === 'contact';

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
      setActiveSection(sectionId);
      if (location.pathname === '/') {
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (sectionId === 'home') {
          window.scrollTo({
            top: 0,
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
          window.history.pushState(null, '', '/');
          return;
        }

        const target = document.getElementById(sectionId);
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
    <header className="sticky top-0 z-40 pt-3 sm:pt-4">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-blueprint-ink"
      >
        {isEn ? 'Skip to main content' : 'Lewati ke konten utama'}
      </a>

      {/* 3-Zone Floating Header Layout (Desktop & Mobile Responsive) */}
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-2.5 px-3.5 sm:gap-3 sm:px-6">
        {/* 1. LEFT: Circular Solid Dark Brand Monogram Emblem */}
        <Link
          to="/"
          onClick={() => {
            setOpenOnPathname(null);
            setActiveSection('home');
          }}
          aria-label={`Beranda ${profile.name}`}
          className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111318] shadow-[0_10px_28px_rgba(5,13,26,0.32)] transition-transform duration-200 hover:scale-105 sm:h-11 sm:w-11"
        >
          <span className="font-display text-xs font-extrabold tracking-tight text-[#FF6B35] transition-colors group-hover:text-lime">
            {profile.monogram}
          </span>
        </Link>

        {/* 2. CENTER: Floating Dark Capsule Navigation with Crisp White Active Pill */}
        <div className="flex justify-center">
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-0.5 rounded-full border border-white/15 bg-[#111318]/95 p-1.5 shadow-[0_14px_34px_rgba(5,13,26,0.32)] backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const isActive = resolvedActiveSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigateSection(item.sectionId, item.href);
                  }}
                  className={`relative inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'font-bold text-[#111318]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-pill"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-white shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* 3. RIGHT: Translate Mode Toggle Pill (SVG Flag EN | ID) + Contact CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            role="group"
            aria-label={isEn ? 'Select language' : 'Pilih bahasa tampilan'}
            className="inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-[#111318]/95 p-1 shadow-[0_12px_30px_rgba(5,13,26,0.3)] backdrop-blur-md"
          >
            <button
              type="button"
              aria-pressed={locale === 'en'}
              aria-label="Switch language to English"
              onClick={() => setLocale('en')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                locale === 'en'
                  ? 'bg-white text-[#111318] shadow-xs'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <FlagIcon code="en" />
              <span>EN</span>
            </button>

            <button
              type="button"
              aria-pressed={locale === 'id'}
              aria-label="Ganti bahasa ke Indonesia"
              onClick={() => setLocale('id')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                locale === 'id'
                  ? 'bg-white text-[#111318] shadow-xs'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <FlagIcon code="id" />
              <span>ID</span>
            </button>
          </div>

          <a
            ref={hireCtaRef}
            href="/#contact"
            onClick={(event) => {
              event.preventDefault();
              handleNavigateSection('contact', '/#contact');
            }}
            className={`group hidden items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-bold shadow-[0_12px_30px_rgba(5,13,26,0.3)] backdrop-blur-md transition-colors duration-200 md:inline-flex ${
              isContactActive
                ? 'border-blueprint-ink/20 bg-lime text-blueprint-ink'
                : 'border-white/15 bg-[#111318]/95 text-white hover:bg-lime hover:text-blueprint-ink'
            }`}
          >
            <span>{isEn ? 'Contact me' : 'Hubungi Saya'}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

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
            aria-label={
              isMobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
            }
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#111318]/95 text-white shadow-lg backdrop-blur-md transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            {isMobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileOpen}
        items={navItems}
        onClose={handleCloseMobileMenu}
        onNavigateSection={handleNavigateSection}
      />
    </header>
  );
}
