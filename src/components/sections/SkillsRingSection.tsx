import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { TechBrandLogo, type TechBrandName } from '../ui/BrandLogo';

interface CoreSkillRingItem {
  id: string;
  name: string;
  brand: TechBrandName;
  percentage: number;
  subtitleId: string;
  subtitleEn: string;
  ringColor: string;
  badgeBg: string;
  badgeText: string;
}

const RING_RADIUS = 38;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const CORE_SKILLS: readonly CoreSkillRingItem[] = [
  {
    id: 'html',
    name: 'HTML',
    brand: 'html',
    percentage: 75,
    subtitleId: 'Susunan halaman & form',
    subtitleEn: 'Page structure & forms',
    ringColor: '#E44D26',
    badgeBg: '#FFF1EC',
    badgeText: '#C23B17',
  },
  {
    id: 'css',
    name: 'CSS',
    brand: 'css',
    percentage: 70,
    subtitleId: 'Layout Flexbox & tampilan HP',
    subtitleEn: 'Flexbox & responsive layouts',
    ringColor: '#2563EB',
    badgeBg: '#EFF6FF',
    badgeText: '#1D4ED8',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    brand: 'tailwind',
    percentage: 65,
    subtitleId: 'Styling cepat & rapi',
    subtitleEn: 'Clean utility-first styling',
    ringColor: '#06B6D4',
    badgeBg: '#ECFEFF',
    badgeText: '#0E7490',
  },
  {
    id: 'php',
    name: 'PHP',
    brand: 'php',
    percentage: 65,
    subtitleId: 'Proses data & koneksi MySQL',
    subtitleEn: 'Backend logic & MySQL queries',
    ringColor: '#6366F1',
    badgeBg: '#EEF2FF',
    badgeText: '#4338CA',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    brand: 'laravel',
    percentage: 58,
    subtitleId: 'Dasar MVC, Blade & routing',
    subtitleEn: 'MVC basics, Blade & routing',
    ringColor: '#EF4444',
    badgeBg: '#FEF2F2',
    badgeText: '#B91C1C',
  },
  {
    id: 'react',
    name: 'React',
    brand: 'react',
    percentage: 52,
    subtitleId: 'Dasar komponen & state UI',
    subtitleEn: 'Components & UI state basics',
    ringColor: '#0EA5E9',
    badgeBg: '#F0F9FF',
    badgeText: '#0369A1',
  },
] as const;

export function SkillsRingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { locale } = usePortfolioUI();
  const isEn = locale === 'en';

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from('.gsap-skill-ring-card', {
        y: 22,
        opacity: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-ring-heading"
      className="bg-sheet-grid relative z-20 -mt-10 scroll-mt-24 rounded-t-[2.25rem] border-t border-border pt-18 pb-18 shadow-[0_-18px_46px_rgba(5,13,26,0.14)] sm:rounded-t-[2.5rem] lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-blueprint uppercase shadow-2xs">
            {isEn ? '01 · Semester 5 Learning Progress' : '01 · Progres Belajar Semester 5'}
          </span>

          <h2
            id="skills-ring-heading"
            className="mt-3.5 font-display text-[clamp(1.85rem,4vw,2.85rem)] leading-tight font-extrabold tracking-[-0.03em] text-ink"
          >
            {isEn ? (
              <>
                Core <span className="text-[#B43E18] italic">Tech Skills</span>
              </>
            ) : (
              <>
                Skill yang{' '}
                <span className="text-[#B43E18] italic">Sedang Ditekuni</span>
              </>
            )}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            {isEn
              ? 'An honest look at the technologies I am actively learning and applying in real web projects during my 5th semester.'
              : 'Gambaran jujur sejauh mana teknologi yang baru dan sedang rutin saya pelajari sambil langsung dipakai bikin proyek web.'}
          </p>
        </div>

        {/* Clean 2-col Mobile / 3-col Desktop Circular-Progress Skill Cards */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:mt-11 sm:gap-6 md:grid-cols-3">
          {CORE_SKILLS.map((skill) => {
            const targetOffset =
              RING_CIRCUMFERENCE * (1 - skill.percentage / 100);

            return (
              <motion.article
                key={skill.id}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.24 }}
                className="gsap-skill-ring-card group flex flex-col items-center rounded-[1.5rem] bg-white px-3.5 py-5 text-center shadow-[0_12px_34px_-14px_rgba(11,29,51,0.09)] ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-[0_22px_46px_-14px_rgba(11,29,51,0.16)] sm:rounded-[1.75rem] sm:px-6 sm:py-8"
              >
                <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                  <svg
                    viewBox="0 0 92 92"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="46"
                      cy="46"
                      r={RING_RADIUS}
                      stroke="#EEF2F6"
                      strokeWidth="4.5"
                      fill="none"
                    />
                    <motion.circle
                      cx="46"
                      cy="46"
                      r={RING_RADIUS}
                      stroke={skill.ringColor}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      initial={{
                        strokeDashoffset: shouldReduceMotion
                          ? targetOffset
                          : RING_CIRCUMFERENCE,
                      }}
                      whileInView={{ strokeDashoffset: targetOffset }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <TechBrandLogo
                      brand={skill.brand}
                      className="h-8 w-8 transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
                    />
                  </div>
                </div>

                <h3 className="mt-3.5 font-display text-sm font-extrabold tracking-tight text-ink sm:mt-4 sm:text-lg">
                  {skill.name}
                </h3>

                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">
                  {isEn ? skill.subtitleEn : skill.subtitleId}
                </p>

                <span
                  style={{
                    backgroundColor: skill.badgeBg,
                    color: skill.badgeText,
                  }}
                  className="mt-3 inline-flex items-center rounded-full px-3 py-0.5 font-mono text-xs font-extrabold tabular-nums sm:mt-3.5"
                >
                  {skill.percentage}%
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
