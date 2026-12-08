import {
  ArrowRight,
  Code2,
  Database,
  FileText,
  Layers,
  Mail,
  Paintbrush,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { Button } from '../ui/Button';
import { ProfileCard3D } from '../ui/ProfileCard3D';

const KINETIC_WORDS = [
  'terstruktur.',
  'responsif.',
  'fungsional.',
  'skalabel.',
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
 * Orbiting asymmetrically around Rizky's 3D Photo Card on the right workbench
 * (instead of symmetric browser corners) — draggable with `motion/react` spring snap!
 */
const COLLAGE_TECH_STICKERS: readonly FloatingStickerSpec[] = [
  {
    id: 'sticker-react',
    category: 'FRONTEND UI',
    title: 'React 19',
    badge: 'SPA',
    tone: 'white',
    positionClass: '-top-5 -left-3 sm:-left-8',
    initialRotate: -9,
    floatDuration: 4.1,
    icon: <Code2 aria-hidden="true" className="h-4 w-4 text-blueprint" />,
  },
  {
    id: 'sticker-laravel',
    category: 'REST & MVC',
    title: 'Laravel',
    badge: 'API',
    tone: 'amber',
    positionClass: 'top-10 -right-3 sm:-right-8',
    initialRotate: 8,
    floatDuration: 4.7,
    icon: <Layers aria-hidden="true" className="h-4 w-4 text-blueprint-ink" />,
  },
  {
    id: 'sticker-ci4',
    category: 'BACKEND & DB',
    title: 'CI 4 & MySQL',
    badge: 'SQL',
    tone: 'white',
    positionClass: 'bottom-14 -left-3 sm:-left-9',
    initialRotate: 7,
    floatDuration: 4.4,
    icon: <Database aria-hidden="true" className="h-4 w-4 text-blueprint" />,
  },
  {
    id: 'sticker-tailwind',
    category: 'DESIGN TOKENS',
    title: 'Tailwind v4',
    badge: 'CSS',
    tone: 'white',
    positionClass: '-bottom-5 -right-2 sm:-right-6',
    initialRotate: -7,
    floatDuration: 3.8,
    icon: <Paintbrush aria-hidden="true" className="h-4 w-4 text-blueprint" />,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { openResumeModal } = usePortfolioUI();

  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(KINETIC_WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // GSAP Staggered Timeline Entrance for Hero Workbench
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-item', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  // Kinetic Typewriter Italic Serif Cycle
  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const currentFullWord = KINETIC_WORDS[wordIndex];
    const typingSpeed = isDeleting ? 46 : 82;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentFullWord.length) {
          setDisplayedText(
            currentFullWord.slice(0, displayedText.length + 1),
          );
        } else {
          window.setTimeout(() => setIsDeleting(true), 1500);
        }
      } else if (displayedText.length > 0) {
        setDisplayedText(currentFullWord.slice(0, displayedText.length - 1));
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % KINETIC_WORDS.length);
      }
    }, typingSpeed);

    return () => {
      window.clearTimeout(timer);
    };
  }, [displayedText, isDeleting, shouldReduceMotion, wordIndex]);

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
      aria-labelledby="hero-heading"
      className="bg-blueprint-grid relative -mt-18 overflow-x-clip pt-28 pb-20 text-white sm:pt-32 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-6 xl:pr-20">
        {/* Asymmetric 12-Column Split Workbench (Left 7 Cols Typography + Right 5 Cols 3D Photo & Sticker Deck) */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* === LEFT 7 COLUMNS: KINETIC EDITORIAL HEADLINE & MINI-BENTO METRICS === */}
          <div className="lg:col-span-7">
            <div className="gsap-hero-item inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-md backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-lime shadow-[0_0_10px_#FFC436]"
              />
              <span>{profile.availability}</span>
            </div>

            <h1 id="hero-heading" className="gsap-hero-item mt-6">
              <span className="block font-mono text-xs font-bold tracking-[0.2em] text-lime uppercase sm:text-sm">
                {profile.name} · {profile.role}
              </span>

              <span className="mt-3 block font-display text-[clamp(2.25rem,5.4vw,4.9rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-white drop-shadow-[0_6px_0_rgba(4,25,22,0.3)]">
                Merancang sistem
              </span>

              <span className="mt-1 block font-display text-[clamp(2.25rem,5.4vw,4.9rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-lime drop-shadow-[0_6px_0_rgba(4,25,22,0.3)]">
                web yang{' '}
                <span className="inline-block font-serif text-[1.12em] font-normal italic text-white underline decoration-lime decoration-2 underline-offset-8">
                  {shouldReduceMotion ? KINETIC_WORDS[0] : displayedText}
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

            <p className="gsap-hero-item mt-6 max-w-[54ch] text-base leading-relaxed text-white/85 sm:text-lg">
              {profile.tagline}
            </p>

            {/* Magnetic GSAP Pill Buttons */}
            <div className="gsap-hero-item mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                variant="primary"
                href="/#work"
                onClick={(event) => handleAnchorClick(event, 'work')}
              >
                <span>Lihat Karya</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>

              <Button
                variant="dark-pill"
                href="/#contact"
                onClick={(event) => handleAnchorClick(event, 'contact')}
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-lime" />
                <span>Hubungi Saya</span>
              </Button>

              <Button
                variant="dark-pill"
                onClick={openResumeModal}
              >
                <FileText aria-hidden="true" className="h-4 w-4 text-lime" />
                <span>Lihat CV</span>
              </Button>

              <Button
                variant="dark-pill"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 aria-hidden="true" className="h-4 w-4 text-lime" />
                <span>GitHub</span>
              </Button>
            </div>

            {/* Integrated Asymmetric Hero Telemetry Strip */}
            <div className="gsap-hero-item mt-11 grid max-w-xl grid-cols-3 gap-3 border-t border-white/15 pt-6">
              <div className="rounded-2xl border border-white/15 bg-blueprint-ink/40 px-3.5 py-3 backdrop-blur-sm">
                <p className="font-display text-xl font-extrabold text-lime tabular-nums sm:text-2xl">
                  0{projects.length}+
                </p>
                <p className="mt-0.5 font-mono text-[10px] tracking-wider text-white/75 uppercase">
                  Studi Kasus
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-blueprint-ink/40 px-3.5 py-3 backdrop-blur-sm">
                <p className="font-display text-xl font-extrabold text-white tabular-nums sm:text-2xl">
                  Sem 5
                </p>
                <p className="mt-0.5 font-mono text-[10px] tracking-wider text-white/75 uppercase">
                  Full Stack
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-blueprint-ink/40 px-3.5 py-3 backdrop-blur-sm">
                <p className="font-display text-xl font-extrabold text-lime sm:text-2xl">
                  MVC+SPA
                </p>
                <p className="mt-0.5 font-mono text-[10px] tracking-wider text-white/75 uppercase">
                  Arsitektur
                </p>
              </div>
            </div>
          </div>

          {/* === RIGHT 5 COLUMNS: 3D PHOTO CARD COLLAGE + ORBITING DRAGGABLE STICKER DECK === */}
          <div className="gsap-hero-item relative mx-auto w-full max-w-[400px] py-4 lg:col-span-5">
            {/* Orbiting Draggable Tech Sticker Cards framing the 3D Photo Card */}
            <div aria-hidden="true" className="hidden sm:block">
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
                        : { scale: 1.08, rotate: 0, zIndex: 40 }
                    }
                    whileDrag={{ scale: 1.12, zIndex: 50 }}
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
                            y: [0, -8, 0],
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
                    className={`absolute z-30 w-38 cursor-grab rounded-2xl border p-3 shadow-[0_18px_38px_-10px_rgba(4,25,22,0.55)] select-none active:cursor-grabbing ${
                      sticker.positionClass
                    } ${
                      isAmber
                        ? 'border-blueprint-ink/20 bg-lime text-blueprint-ink'
                        : 'border-white/80 bg-white text-blueprint-ink'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                          isAmber ? 'bg-blueprint-ink/10' : 'bg-blueprint/10'
                        }`}
                      >
                        {sticker.icon}
                      </span>
                      <span className="font-mono text-[9px] font-bold tracking-wider opacity-65">
                        {sticker.badge}
                      </span>
                    </div>
                    <p className="mt-2.5 font-mono text-[9px] font-semibold tracking-wider uppercase opacity-65">
                      {sticker.category}
                    </p>
                    <p className="font-display text-base leading-tight font-extrabold tracking-tight">
                      {sticker.title}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Centerpiece Interactive 3D Draggable Photo ID Card */}
            <div className="relative z-20">
              <ProfileCard3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
