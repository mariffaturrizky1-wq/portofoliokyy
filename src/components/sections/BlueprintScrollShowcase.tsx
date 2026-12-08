import { CheckCircle2, Layers, Rocket, Sparkles, Zap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';

const TELEMETRY_BARS = [
  { label: 'Clean UI & Responsivitas', score: '98%' },
  { label: 'REST API & MVC Structure', score: '95%' },
  { label: 'TypeScript & Test Coverage', score: '96%' },
] as const;

const MARQUEE_ITEMS = [
  'REACT 19 SPA',
  'LARAVEL REST API',
  'CODEIGNITER 4 MVC',
  'TAILWIND CSS V4',
  'MYSQL DATABASE',
  'CLEAN ARCHITECTURE',
] as const;

/**
 * Bespoke Asymmetric Showcase Deck powered by GSAP ScrollTrigger + `motion/react`:
 * - GSAP ScrollTrigger scrubbed horizontal blueprint ribbon
 * - Left 5-col Spotlight Device Telemetry Mockup + floating glass pills
 * - Right 7-col Narrative + Integrated 2+1 Asymmetric Craft Bento Mosaic (non-template placement)
 */
export function BlueprintScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const portalCardRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const portalEl = portalCardRef.current;
    const marqueeEl = marqueeTrackRef.current;

    if (!sectionEl || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      if (marqueeEl) {
        gsap.fromTo(
          marqueeEl,
          { xPercent: 0 },
          {
            xPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      }

      if (portalEl) {
        gsap.fromTo(
          portalEl,
          { scale: 0.92, y: 44 },
          {
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: portalEl,
              start: 'top 88%',
              end: 'top 38%',
              scrub: 0.6,
            },
          },
        );
      }

      gsap.from('.gsap-bento-tile', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gsap-bento-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Filosofi pengembangan sistem"
      className="bg-blueprint-grid relative overflow-hidden pt-4 pb-28 text-white sm:pb-36"
    >
      {/* GSAP ScrollTrigger Scrubbed Architectural Ticker Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/15 bg-blueprint-ink/45 py-3 backdrop-blur-xs"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center gap-8 px-6 font-mono text-xs font-bold tracking-[0.22em] text-white/80 uppercase"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 xl:pr-20">
        {/* GSAP Scroll-Expanded Asymmetric Blueprint Portal Deck */}
        <div
          ref={portalCardRef}
          className="bg-blueprint-grid relative rounded-[2.25rem] border-2 border-white/45 p-6 shadow-[0_34px_90px_-18px_rgba(2,14,12,0.72)] ring-1 ring-white/15 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* === LEFT 5 COLUMNS: DEVICE TELEMETRY SPOTLIGHT + FLOATING SATELLITES === */}
            <div className="relative mx-auto flex w-full max-w-[330px] flex-col items-center lg:col-span-5">
              {/* Floating Top-Left Satellite Pill */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-4 -left-2 z-20 inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-blueprint-ink/75 px-3.5 py-2 text-xs text-white shadow-xl backdrop-blur-xl sm:-left-6"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-lime text-blueprint-ink">
                  <Zap aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <div className="leading-tight">
                  <p className="font-bold text-white">React + Laravel</p>
                  <p className="font-mono text-[10px] text-white/75">
                    Full Stack Ready
                  </p>
                </div>
              </motion.div>

              {/* Smartphone Chassis Telemetry Card */}
              <div className="relative w-full max-w-[260px] rounded-[2.6rem] border-[5px] border-blueprint-ink bg-blueprint-deep p-5 shadow-2xl ring-2 ring-white/30">
                <div
                  aria-hidden="true"
                  className="mx-auto h-4 w-20 rounded-full bg-blueprint-ink"
                />

                {/* Circular Score Gauge */}
                <div className="mt-5 flex flex-col items-center">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-full w-full -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="rgba(246,244,238,0.16)"
                        strokeWidth="8"
                        fill="none"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#FFC436"
                        strokeWidth="8"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray="251.2"
                        initial={{
                          strokeDashoffset: shouldReduceMotion ? 10 : 120,
                        }}
                        whileInView={{ strokeDashoffset: 10 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: 'easeOut' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-3xl font-extrabold text-white tabular-nums">
                        98
                      </span>
                      <span className="font-mono text-[9px] tracking-wider text-lime uppercase">
                        CRAFT SCORE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Animated Metric Bars */}
                <div className="mt-5 space-y-3">
                  {TELEMETRY_BARS.map((bar) => (
                    <div
                      key={bar.label}
                      className="rounded-xl bg-blueprint-ink/55 p-2.5"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/90">
                        <span>{bar.label}</span>
                        <span className="text-lime tabular-nums">
                          {bar.score}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <motion.div
                          initial={{
                            width: shouldReduceMotion ? bar.score : '20%',
                          }}
                          whileInView={{ width: bar.score }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          className="h-full rounded-full bg-lime"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-white/75">
                  <span>BUILD ID</span>
                  <span className="font-bold text-lime">
                    {profile.monogram}DEV
                  </span>
                </div>
              </div>

              {/* Floating Bottom-Right Satellite Pill */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
                transition={{
                  duration: 4.1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -right-2 -bottom-4 z-20 inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-blueprint-ink/75 px-3.5 py-2 text-xs text-white shadow-xl backdrop-blur-xl sm:-right-6"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-lime">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-bold text-white">Open to Work</p>
                  <p className="font-mono text-[10px] text-white/75">
                    Freelance &amp; Magang
                  </p>
                </div>
              </motion.div>
            </div>

            {/* === RIGHT 7 COLUMNS: EDITORIAL HEADLINE + ASYMMETRIC 2+1 CRAFT BENTO MOSAIC === */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-lime uppercase">
                ENGINEERING PHILOSOPHY
              </p>

              <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.08] font-extrabold tracking-[-0.03em]">
                <span className="text-lime">Rancang logikanya,</span>{' '}
                <span className="text-white">wujudkan produknya.</span>
              </h2>

              <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/85 sm:text-base">
                <strong className="font-bold text-white">
                  {profile.monogram.toLowerCase()}.dev
                </strong>{' '}
                merakit antarmuka web modern, sistem manajemen basis data MySQL,
                serta arsitektur REST API &amp; MVC yang rapi, cepat, dan nyaman
                dipakai di berbagai perangkat.
              </p>

              {/* Integrated 2 + 1 Asymmetric Bento Mosaic (replaces boring 3-equal-column row!) */}
              <div className="gsap-bento-grid mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Tile 1 */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="gsap-bento-tile flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 text-ink shadow-md"
                >
                  <div>
                    <h3 className="font-display text-base leading-tight font-extrabold tracking-tight text-ink uppercase">
                      Antarmuka Responsif
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      UI presisi, interaktif, dan nyaman di semua ukuran layar.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blueprint px-3.5 py-1.5 text-xs font-bold text-white">
                      <Sparkles
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-lime"
                      />
                      <span>{profile.monogram.toLowerCase()}.dev</span>
                    </span>
                    <span className="-rotate-6 rounded-xl border border-blueprint-ink/15 bg-lime px-3 py-1 font-mono text-xs font-extrabold text-blueprint-ink">
                      React 19
                    </span>
                  </div>
                </motion.div>

                {/* Tile 2 */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="gsap-bento-tile flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 text-ink shadow-md"
                >
                  <div>
                    <h3 className="font-display text-base leading-tight font-extrabold tracking-tight text-ink uppercase">
                      Kode Terstruktur
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Arsitektur MVC, REST API, &amp; skema database mudah dirawat.
                    </p>
                  </div>

                  <div className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-blueprint p-1">
                    <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-semibold text-white">
                      Laravel
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 font-mono text-xs font-extrabold text-blueprint-ink">
                      <Layers aria-hidden="true" className="h-3 w-3" />
                      <span>Tailwind v4</span>
                    </span>
                  </div>
                </motion.div>

                {/* Tile 3 — Full-Span Horizontal Accent Bento */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  className="gsap-bento-tile flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/25 bg-blueprint-ink/60 p-6 backdrop-blur-md sm:col-span-2 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-base leading-tight font-extrabold tracking-tight text-white uppercase">
                      Siap Berkolaborasi
                    </h3>
                    <p className="mt-1 text-xs text-white/80">
                      Terbuka untuk proyek freelance &amp; magang pengembangan web
                      ({profile.location}).
                    </p>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-3 rounded-2xl border border-blueprint-ink/15 bg-lime px-5 py-2.5 text-blueprint-ink shadow-sm">
                    <Rocket aria-hidden="true" className="h-4 w-4" />
                    <div className="text-left leading-none">
                      <p className="font-mono text-[10px] font-bold tracking-wider uppercase">
                        STUDI KASUS
                      </p>
                      <p className="mt-1 font-display text-xl font-extrabold tabular-nums">
                        0{projects.length}+
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
