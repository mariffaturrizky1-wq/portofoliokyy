import { Briefcase, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { profile } from '../../data/profile';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { TechBrandLogo, type TechBrandName } from '../ui/BrandLogo';
import { SectionHeading } from '../ui/SectionHeading';

const SUPPORTING_TOOLS: readonly { name: string; brand: TechBrandName }[] = [
  { name: 'CodeIgniter 4', brand: 'codeigniter' },
  { name: 'MySQL Database', brand: 'mysql' },
  { name: 'Git & GitHub', brand: 'git' },
] as const;

export function AboutSkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { openResumeModal, locale } = usePortfolioUI();
  const isEn = locale === 'en';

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

  const bioParagraphs = isEn
    ? (profile.bioEn ?? profile.bio)
    : profile.bio;

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="bg-sheet-grid relative z-20 -mt-8 scroll-mt-24 rounded-t-[2.25rem] border-t border-b border-border py-18 shadow-[0_-18px_45px_rgba(5,13,26,0.16)] sm:rounded-t-[2.5rem] lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-10">
        <SectionHeading
          index="04"
          eyebrow={isEn ? 'About & Study Timeline' : 'Tentang & Perjalanan'}
          headingId="about-heading"
          title={
            isEn
              ? 'Background & Campus Journey'
              : 'Tentang Saya & Perjalanan Kuliah'
          }
          description={
            isEn
              ? 'How my coding journey started from Semester 1 basics and grew into real deployed web projects in Semester 5.'
              : 'Cerita singkat proses belajar koding saya dari awal masuk kuliah sampai mulai rutin menaruh proyek web ke hosting.'
          }
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-7 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {/* LEFT 7 COLS: Connected GSAP Scroll-Progress Experience Roadmap */}
          <div
            id="experience"
            className="scroll-mt-24 rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-8 lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-elevated px-3.5 py-1 font-mono text-xs font-bold text-blueprint uppercase">
              <Briefcase aria-hidden="true" className="h-3.5 w-3.5" />
              <span>
                {isEn
                  ? 'STUDY & PROJECT TIMELINE'
                  : 'CATATAN BELAJAR & PROYEK'}
              </span>
            </span>

            <div className="gsap-roadmap-list relative mt-6 space-y-5 pl-6 sm:mt-7 sm:space-y-6 sm:pl-7">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2 w-0.5 bg-border"
              />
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
                  className="relative rounded-2xl border border-border bg-surface-elevated/45 p-4 transition-colors hover:border-blueprint/40 hover:bg-surface sm:p-5"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 -left-[23px] h-3.5 w-3.5 rounded-full border-2 sm:top-6 sm:-left-[27px] ${
                      idx === 0
                        ? 'border-blueprint bg-lime'
                        : 'border-blueprint bg-surface'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-blueprint px-3 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                      {isEn ? (exp.periodEn ?? exp.period) : exp.period}
                    </span>
                    <span className="font-mono text-xs font-medium text-muted">
                      {isEn ? (exp.companyEn ?? exp.company) : exp.company}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base leading-snug font-extrabold tracking-tight text-ink sm:mt-3 sm:text-xl">
                    {isEn ? (exp.roleEn ?? exp.role) : exp.role}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {isEn ? (exp.highlightEn ?? exp.highlight) : exp.highlight}
                  </p>
                </motion.article>
              ))}
            </div>

            <div className="mt-6 border-t border-border pt-5 sm:mt-7">
              <p className="font-mono text-[11px] font-bold tracking-wider text-muted uppercase">
                {isEn
                  ? 'Database & Daily Dev Tools'
                  : 'Database & Tools Pendukung Sehari-hari'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUPPORTING_TOOLS.map((tool) => (
                  <span
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs font-semibold text-ink sm:px-3.5"
                  >
                    <TechBrandLogo brand={tool.brand} className="h-4 w-4" />
                    <span>{tool.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: Sticky Ocean Blueprint Bio Card */}
          <div className="bg-blueprint-grid rounded-3xl border border-blueprint p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-xs font-bold text-lime uppercase">
              {isEn ? 'SHORT BIO' : 'PERKENALAN SINGKAT'}
            </span>

            <div className="mt-5 space-y-4">
              {bioParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'text-sm leading-relaxed font-medium text-white sm:text-base'
                      : 'text-sm leading-relaxed text-white/80 sm:text-base'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-7 divide-y divide-white/15 rounded-2xl border border-white/20 bg-blueprint-ink/45 backdrop-blur-xs sm:mt-8">
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="font-mono text-xs text-white/70 uppercase">
                  {isEn ? 'Focus' : 'Fokus'}
                </dt>
                <dd className="text-right text-xs font-bold text-lime sm:text-sm">
                  {profile.role}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="font-mono text-xs text-white/70 uppercase">
                  {isEn ? 'Location' : 'Domisili'}
                </dt>
                <dd className="text-right font-mono text-xs font-medium text-white tabular-nums">
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="font-mono text-xs text-white/70 uppercase">
                  {isEn ? 'Status' : 'Status'}
                </dt>
                <dd className="inline-flex items-center gap-2 text-right text-xs font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    {isEn
                      ? (profile.availabilityEn ?? profile.availability)
                      : profile.availability}
                  </span>
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={openResumeModal}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 font-mono text-xs font-extrabold text-blueprint-ink shadow-md transition-colors hover:bg-lime-hover"
            >
              <FileText aria-hidden="true" className="h-4 w-4" />
              <span>
                {isEn
                  ? 'Preview & Print CV (ATS-Ready)'
                  : 'Lihat & Cetak CV (ATS-Ready)'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
