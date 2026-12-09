import { ArrowRight, FileText, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { getBeachPreset } from '../../data/backgrounds';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { SocialBrandLogo, TechBrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';
import { ProfileCard3D } from '../ui/ProfileCard3D';

const KINETIC_WORDS_ID = [
  'rapi.',
  'cepat.',
  'jelas.',
  'siap pakai.',
] as const;

const KINETIC_WORDS_EN = [
  'clean.',
  'fast.',
  'clear.',
  'ready to use.',
] as const;

interface FloatingStickerSpec {
  id: string;
  category: string;
  title: string;
  badge: string;
  tone: 'white' | 'amber';
  positionClass: string;
  initialRotate: number;
  floatDuration: number;
  icon: ReactNode;
}

/**
 * Positioned comfortably outside the 295px 3D Profile Card perimeter
 * so stickers frame Rizky's photo card without covering MMR.DEV or footer text.
 */
const COLLAGE_TECH_STICKERS: readonly FloatingStickerSpec[] = [
  {
    id: 'sticker-html-css',
    category: 'WEB CORE',
    title: 'HTML & CSS',
    badge: 'UI',
    tone: 'white',
    positionClass: '-top-6 -left-6 xl:-left-9',
    initialRotate: -8,
    floatDuration: 4.1,
    icon: <TechBrandLogo brand="html" className="h-5 w-5" />,
  },
  {
    id: 'sticker-laravel',
    category: 'BACKEND',
    title: 'PHP & Laravel',
    badge: 'MVC',
    tone: 'amber',
    positionClass: 'top-14 -right-6 xl:-right-9',
    initialRotate: 7,
    floatDuration: 4.7,
    icon: <TechBrandLogo brand="laravel" className="h-5 w-5" />,
  },
  {
    id: 'sticker-react',
    category: 'FRONTEND',
    title: 'React UI',
    badge: 'JSX',
    tone: 'white',
    positionClass: 'bottom-20 -left-7 xl:-left-10',
    initialRotate: 6,
    floatDuration: 4.4,
    icon: <TechBrandLogo brand="react" className="h-5 w-5" />,
  },
  {
    id: 'sticker-tailwind',
    category: 'STYLING',
    title: 'Tailwind CSS',
    badge: 'CSS',
    tone: 'white',
    positionClass: '-bottom-6 -right-5 xl:-right-8',
    initialRotate: -6,
    floatDuration: 3.8,
    icon: <TechBrandLogo brand="tailwind" className="h-5 w-5" />,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { openResumeModal, locale } = usePortfolioUI();
  const isEn = locale === 'en';
  const cliffsWallpaper = getBeachPreset('cliffs');

  const kineticWords = isEn ? KINETIC_WORDS_EN : KINETIC_WORDS_ID;
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState<number>(
    KINETIC_WORDS_ID[0].length,
  );
  const [isDeleting, setIsDeleting] = useState(false);

  const currentFullWord = kineticWords[wordIndex % kineticWords.length];
  const displayedText = currentFullWord.slice(
    0,
    Math.min(charCount, currentFullWord.length),
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { yPercent: -4, scale: 1.12 },
          {
            yPercent: 16,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const typingSpeed = isDeleting ? 48 : 86;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentFullWord.length) {
          setCharCount((prev) => prev + 1);
        } else {
          window.setTimeout(() => setIsDeleting(true), 1500);
        }
      } else if (charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % kineticWords.length);
      }
    }, typingSpeed);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    charCount,
    currentFullWord.length,
    isDeleting,
    kineticWords.length,
    shouldReduceMotion,
  ]);

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  const githubUrl =
    contactInfo.socialLinks.find((item) =>
      item.label.toLowerCase().includes('github'),
    )?.url ?? 'https://github.com/mariffaturrizky1-wq';

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="bg-blueprint-grid relative -mt-16 overflow-x-clip pt-24 pb-20 text-white sm:-mt-18 sm:pt-32 sm:pb-28"
    >
      {/* Beach Wallpaper #1 (Cliffs & Ocean Mist) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          ref={bgImageRef}
          src={cliffsWallpaper.imageUrl}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full scale-110 object-cover object-center will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{ background: cliffsWallpaper.heroOverlayStyle }}
        />
        <div
          className="absolute inset-0 opacity-28"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(247, 245, 240, 0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(247, 245, 240, 0.10) 1px, transparent 1px)',
            backgroundSize: '120px 120px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* === LEFT 7 COLUMNS: HUMAN-TONED HEADLINE, CTAS & METRICS === */}
          <div className="lg:col-span-7">
            <div className="gsap-hero-item inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-blueprint-ink/50 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white uppercase shadow-md backdrop-blur-md sm:px-4 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-lime shadow-[0_0_10px_#FFC436]"
              />
              <span>
                {isEn
                  ? (profile.availabilityEn ?? profile.availability)
                  : profile.availability}
              </span>
            </div>

            <h1 id="hero-heading" className="gsap-hero-item mt-5 sm:mt-6">
              <span className="block font-mono text-xs font-bold tracking-[0.16em] text-lime uppercase sm:text-sm">
                {profile.name} · {profile.role}
              </span>

              <span className="mt-2.5 block font-display text-[clamp(2.05rem,5.3vw,4.7rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-white drop-shadow-[0_6px_0_rgba(4,25,22,0.3)] sm:mt-3">
                {isEn ? 'Building websites' : 'Bikin website'}
              </span>

              <span className="mt-1 block font-display text-[clamp(2.05rem,5.3vw,4.7rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-lime drop-shadow-[0_6px_0_rgba(4,25,22,0.3)]">
                {isEn ? 'that stay ' : 'yang '}
                <span className="inline-block font-serif text-[1.1em] font-normal text-white italic underline decoration-lime decoration-2 underline-offset-8">
                  {shouldReduceMotion ? kineticWords[0] : displayedText}
                  {!shouldReduceMotion ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block animate-pulse font-sans font-light text-lime"
                    >
                      |
                    </span>
                  ) : null}
                </span>
              </span>
            </h1>

            <p className="gsap-hero-item mt-5 max-w-[54ch] text-sm leading-relaxed text-white/88 sm:mt-6 sm:text-lg">
              {isEn
                ? (profile.taglineEn ?? profile.tagline)
                : profile.tagline}
            </p>

            {/* Mobile-Responsive CTA Pill Buttons */}
            <div className="gsap-hero-item mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
              <Button
                variant="primary"
                href="/#work"
                onClick={(event) => handleAnchorClick(event, 'work')}
                className="px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isEn ? 'View Projects' : 'Lihat Karya'}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>

              <Button
                variant="dark-pill"
                href="/#contact"
                onClick={(event) => handleAnchorClick(event, 'contact')}
                className="px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-lime" />
                <span>{isEn ? 'Contact Me' : 'Hubungi Saya'}</span>
              </Button>

              <Button
                variant="dark-pill"
                onClick={openResumeModal}
                className="px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm"
              >
                <FileText aria-hidden="true" className="h-4 w-4 text-lime" />
                <span>{isEn ? 'View Resume' : 'Lihat CV'}</span>
              </Button>

              <Button
                variant="dark-pill"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm"
              >
                <SocialBrandLogo
                  label="GitHub"
                  className="h-4.5 w-4.5 rounded-full bg-white p-0.5"
                />
                <span>GitHub</span>
              </Button>
            </div>

            {/* Quick Summary Metrics */}
            <div className="gsap-hero-item mt-9 grid max-w-xl grid-cols-3 gap-2.5 border-t border-white/15 pt-5 sm:mt-11 sm:gap-3 sm:pt-6">
              <div className="rounded-2xl border border-white/15 bg-blueprint-ink/40 px-3 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                <p className="font-display text-lg font-extrabold text-lime tabular-nums sm:text-2xl">
                  0{projects.length}
                </p>
                <p className="mt-0.5 font-mono text-[9px] tracking-wider text-white/75 uppercase sm:text-[10px]">
                  {isEn ? 'Live Websites' : 'Web Online'}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-blueprint-ink/40 px-3 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                <p className="font-display text-lg font-extrabold text-white tabular-nums sm:text-2xl">
                  Sem 5
                </p>
                <p className="mt-0.5 font-mono text-[9px] tracking-wider text-white/75 uppercase sm:text-[10px]">
                  {isEn ? 'Informatics' : 'Informatika'}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-blueprint-ink/40 px-3 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                <p className="font-display text-lg font-extrabold text-lime sm:text-2xl">
                  {isEn ? 'Open' : 'Siap'}
                </p>
                <p className="mt-0.5 font-mono text-[9px] tracking-wider text-white/75 uppercase sm:text-[10px]">
                  {isEn ? 'Intern / Freelance' : 'Magang / Proyek'}
                </p>
              </div>
            </div>
          </div>

          {/* === RIGHT 5 COLUMNS: 3D PHOTO CARD + NON-OVERLAPPING STICKER FRAME === */}
          <div className="gsap-hero-item relative mx-auto w-full max-w-[450px] py-2 sm:py-6 lg:col-span-5">
            {/* Desktop/Tablet Orbiting Stickers positioned clear of 3D card text */}
            <div aria-hidden="true" className="hidden md:block">
              {COLLAGE_TECH_STICKERS.map((sticker) => {
                const isAmber = sticker.tone === 'amber';
                return (
                  <motion.div
                    key={sticker.id}
                    drag={!shouldReduceMotion}
                    dragSnapToOrigin
                    dragElastic={0.32}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { scale: 1.07, rotate: 0, zIndex: 40 }
                    }
                    whileDrag={{ scale: 1.1, zIndex: 50 }}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, rotate: sticker.initialRotate }
                        : {
                            opacity: 0,
                            scale: 0.85,
                            rotate: sticker.initialRotate,
                          }
                    }
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1, rotate: sticker.initialRotate }
                        : {
                            opacity: 1,
                            scale: 1,
                            rotate: sticker.initialRotate,
                            y: [0, -7, 0],
                          }
                    }
                    transition={{
                      opacity: { duration: 0.45 },
                      scale: { duration: 0.45 },
                      y: {
                        duration: sticker.floatDuration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className={`absolute z-30 w-35 cursor-grab rounded-2xl border p-2.5 shadow-[0_18px_38px_-10px_rgba(4,25,22,0.55)] select-none active:cursor-grabbing ${
                      sticker.positionClass
                    } ${
                      isAmber
                        ? 'border-blueprint-ink/20 bg-lime text-blueprint-ink'
                        : 'border-white/80 bg-white text-blueprint-ink'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                          isAmber ? 'bg-blueprint-ink/10' : 'bg-blueprint/10'
                        }`}
                      >
                        {sticker.icon}
                      </span>
                      <span className="font-mono text-[9px] font-bold tracking-wider opacity-65">
                        {sticker.badge}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[9px] font-semibold tracking-wider uppercase opacity-65">
                      {sticker.category}
                    </p>
                    <p className="font-display text-sm leading-tight font-extrabold tracking-tight">
                      {sticker.title}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="relative z-20">
              <ProfileCard3D />
            </div>

            {/* Clean Mobile Stack Strip (< md) so mobile screens look intentional without floating overlap */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:hidden">
              {COLLAGE_TECH_STICKERS.map((sticker) => (
                <span
                  key={sticker.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-blueprint-ink/55 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm"
                >
                  {sticker.icon}
                  <span>{sticker.title}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
