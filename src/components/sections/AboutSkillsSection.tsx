import { Briefcase, Code2, Database, FileText, Layers, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { profile } from '../../data/profile';
import { skillGroups } from '../../data/skills';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { SectionHeading } from '../ui/SectionHeading';

const SKILL_ICONS: readonly ReactNode[] = [
  <Code2 key="fe" aria-hidden="true" className="h-5 w-5" />,
  <Layers key="be" aria-hidden="true" className="h-5 w-5" />,
  <Database key="db" aria-hidden="true" className="h-5 w-5" />,
  <Wrench key="tool" aria-hidden="true" className="h-5 w-5" />,
];

/**
 * Reversed Editorial Placement + GSAP Scroll-Progress Roadmap Track:
 * - Left 7 Cols: Connected vertical experience roadmap with GSAP ScrollTrigger progress bar
 * - Right 5 Cols: Sticky Deep Emerald Blueprint Bio & Personal Telemetry Card
 * - Bottom Mosaic: Asymmetric 7/5 — 5/7 Bento Skill Grid (avoids uniform 4-equal-column template)
 */
export function AboutSkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { openResumeModal } = usePortfolioUI();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const lineEl = progressLineRef.current;
    if (!sectionEl || !lineEl || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineEl,
        { scaleY: 0.15 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.gsap-roadmap-list',
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        },
      );
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="bg-sheet-grid scroll-mt-20 border-b border-border py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 xl:pr-20">
        <SectionHeading
          index="02"
          eyebrow="Tentang & Keahlian"
          headingId="about-heading"
          title="Fondasi Teknis & Perjalanan"
          description="Berangkat dari pemahaman logika pemrograman dasar hingga membangun arsitektur aplikasi web full-stack yang rapi dan teruji."
        />

        {/* Reversed Asymmetric Split: Left 7 Cols Timeline Roadmap + Right 5 Cols Sticky Blueprint Bio */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT 7 COLS: Connected GSAP Scroll-Progress Experience Roadmap */}
          <div className="rounded-3xl border border-border bg-surface p-7 shadow-xs sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-elevated px-3.5 py-1 font-mono text-xs font-bold text-blueprint uppercase">
              <Briefcase aria-hidden="true" className="h-3.5 w-3.5" />
              <span>RIWAYAT PENGEMBANGAN &amp; STUDI</span>
            </span>

            <div className="gsap-roadmap-list relative mt-7 space-y-6 pl-7">
              {/* Background vertical track */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2 w-0.5 bg-border"
              />
              {/* GSAP ScrollTrigger scrubbed Signal-Amber active track */}
              <div
                ref={progressLineRef}
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2 w-0.5 bg-blueprint"
              />

              {profile.experience.map((exp, idx) => (
                <motion.article
                  key={`${exp.period}-${exp.role}`}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -14 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-border bg-surface-elevated/45 p-5 transition-colors hover:border-blueprint/40 hover:bg-surface"
                >
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[27px] h-3.5 w-3.5 rounded-full border-2 ${
                      idx === 0
                        ? 'border-blueprint bg-lime'
                        : 'border-blueprint bg-surface'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-blueprint px-3 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                      {exp.period}
                    </span>
                    <span className="font-mono text-xs font-medium text-muted">
                      {exp.company}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg leading-snug font-extrabold tracking-tight text-ink sm:text-xl">
                    {exp.role}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {exp.highlight}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* RIGHT 5 COLS: Sticky Deep Emerald Blueprint Bio Card */}
          <div className="bg-blueprint-grid rounded-3xl border border-blueprint p-7 text-white shadow-xl sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-xs font-bold text-lime uppercase">
              PROFIL SINGKAT
            </span>

            <div className="mt-5 space-y-4">
              {profile.bio.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'text-base leading-relaxed font-medium text-white'
                      : 'text-sm leading-relaxed text-white/80 sm:text-base'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 divide-y divide-white/15 rounded-2xl border border-white/20 bg-blueprint-ink/45 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="font-mono text-xs text-white/70 uppercase">
                  Peran Fokus
                </dt>
                <dd className="text-right text-xs font-bold text-lime sm:text-sm">
                  {profile.role}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="font-mono text-xs text-white/70 uppercase">
                  Domisili
                </dt>
                <dd className="text-right font-mono text-xs font-medium text-white tabular-nums">
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="font-mono text-xs text-white/70 uppercase">
                  Ketersediaan
                </dt>
                <dd className="inline-flex items-center gap-2 text-right text-xs font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-lime"
                  />
                  <span>{profile.availability}</span>
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={openResumeModal}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 font-mono text-xs font-extrabold text-blueprint-ink shadow-md transition-colors hover:bg-lime-hover"
            >
              <FileText aria-hidden="true" className="h-4 w-4" />
              <span>Pratinjau &amp; Unduh CV (ATS-Ready)</span>
            </button>
          </div>
        </div>

        {/* Lower Asymmetric 7/5 — 5/7 Skills Bento Mosaic */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs font-bold tracking-[0.16em] text-blueprint uppercase">
              STACK &amp; MATRIKS KEAHLIAN
            </p>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-semibold text-muted tabular-nums">
              04 BIDANG KEAHLIAN
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {skillGroups.map((group, groupIdx) => {
              const colSpan =
                groupIdx === 0 || groupIdx === 3
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';
              const isAmberCard = groupIdx === 1;

              return (
                <motion.div
                  key={group.category}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: groupIdx * 0.06 }}
                  className={`${colSpan} flex flex-col justify-between rounded-3xl border p-6 shadow-xs transition-shadow hover:shadow-lg sm:p-7 ${
                    isAmberCard
                      ? 'border-blueprint-ink/15 bg-lime text-blueprint-ink'
                      : 'border-border bg-surface text-ink'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                          isAmberCard
                            ? 'bg-blueprint text-white'
                            : 'bg-accent-soft text-blueprint'
                        }`}
                      >
                        {SKILL_ICONS[groupIdx % SKILL_ICONS.length]}
                      </span>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isAmberCard ? 'text-blueprint-ink/75' : 'text-muted'
                        }`}
                      >
                        02.{groupIdx + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl leading-snug font-extrabold tracking-tight">
                      {group.category}
                    </h3>

                    <ul
                      className={`mt-4 flex flex-wrap gap-2 border-t pt-4 ${
                        isAmberCard
                          ? 'border-blueprint-ink/15'
                          : 'border-border'
                      }`}
                    >
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold ${
                            isAmberCard
                              ? 'bg-blueprint-ink/10 text-blueprint-ink'
                              : 'border border-border bg-surface-elevated text-ink/90'
                          }`}
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
