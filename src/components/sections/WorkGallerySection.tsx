import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { contactInfo } from '../../data/contact';
import {
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABELS_EN,
  projects,
} from '../../data/projects';
import type { ProjectCategory } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { SocialBrandLogo } from '../ui/BrandLogo';

type FilterOption = 'Semua' | ProjectCategory;

const FILTER_OPTIONS: readonly FilterOption[] = [
  'Semua',
  ...PROJECT_CATEGORIES,
] as const;

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function formatLiveDomain(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

export function WorkGallerySection() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('Semua');
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { locale } = usePortfolioUI();
  const isEn = locale === 'en';

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from('.gsap-project-card', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  const githubUrl =
    contactInfo.socialLinks.find((item) =>
      item.label.toLowerCase().includes('github'),
    )?.url ?? 'https://github.com/mariffaturrizky1-wq';

  const getCategoryLabel = (category: FilterOption): string => {
    if (!isEn) {
      return category;
    }
    if (category === 'Semua') {
      return 'All';
    }
    return PROJECT_CATEGORY_LABELS_EN[category];
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="bg-sheet-grid relative z-20 scroll-mt-24 border-t border-b border-border pt-14 pb-20 lg:pt-18 lg:pb-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-10">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
          <div>
            <span className="font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
              {isEn ? '02 · Selected Live Work' : '02 · Proyek yang Sudah Online'}
            </span>
            <h2
              id="work-heading"
              className="mt-1.5 font-display text-[clamp(2rem,4.8vw,3.3rem)] leading-none font-extrabold tracking-[-0.035em] text-ink"
            >
              {isEn ? (
                <>
                  My Latest{' '}
                  <span className="font-extrabold text-[#B43E18] italic">
                    Projects
                  </span>
                </>
              ) : (
                <>
                  Proyek{' '}
                  <span className="font-extrabold text-[#B43E18] italic">
                    Terbaru
                  </span>
                </>
              )}
            </h2>
          </div>

          <a
            href={`${githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-blueprint-ink py-1.5 pr-1.5 pl-4 text-xs font-bold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 sm:gap-3.5 sm:pl-5 sm:text-sm"
          >
            <span>
              {isEn ? 'View All on GitHub' : 'Lihat Semua di GitHub'}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-blueprint-ink transition-transform duration-200 group-hover:translate-x-0.5 sm:h-8 sm:w-8">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:mt-7 sm:gap-4">
          <div
            role="toolbar"
            aria-label={isEn ? 'Filter project category' : 'Filter kategori proyek'}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-3.5',
                    isActive
                      ? 'border-blueprint-ink bg-blueprint-ink text-white shadow-xs'
                      : 'border-border bg-surface text-muted hover:border-blueprint-ink/40 hover:text-ink',
                  )}
                >
                  {getCategoryLabel(category)}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="font-mono text-xs text-muted tabular-nums"
          >
            {isEn ? 'Showing' : 'Menampilkan'}{' '}
            {String(filteredProjects.length).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')}{' '}
            {isEn ? 'projects' : 'proyek'}
          </p>
        </div>

        {/* 2x2 Clean White Rounded Card Grid with Uniform Badge Structure */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-9 sm:gap-7 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const displayTitle = isEn
                ? (project.titleEn ?? project.title)
                : project.title;

              return (
                <motion.article
                  key={project.slug}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  className="gsap-project-card group relative flex flex-col rounded-[1.5rem] bg-surface p-3 shadow-[0_12px_34px_-12px_rgba(9,19,34,0.14)] ring-1 ring-black/[0.06] transition-shadow duration-300 hover:shadow-[0_24px_48px_-14px_rgba(9,19,34,0.22)] sm:rounded-[1.75rem] sm:p-4"
                >
                  {/* Real Live Website Screenshot + Consistent Bottom-Left Domain Badge */}
                  <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-xl bg-surface-elevated ring-1 ring-black/[0.08] sm:rounded-2xl">
                    <img
                      src={project.coverImage}
                      alt={
                        isEn
                          ? `Live website preview of ${displayTitle}`
                          : `Tampilan asli website ${displayTitle}`
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />

                    {project.liveUrl ? (
                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-blueprint-ink/88 px-3 py-1 font-mono text-[10px] font-bold text-white shadow-md backdrop-blur-sm">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
                        />
                        <span>{formatLiveDomain(project.liveUrl)}</span>
                      </span>
                    ) : null}
                  </div>

                  {/* Uniform Two-Tier Pill Row so Card 1 & Card 2 Always Match Height */}
                  <div className="mt-3.5 space-y-2 px-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#F5D0BD] bg-[#FFF2EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#9A3412]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="relative z-20 flex flex-wrap items-center gap-1.5">
                      <Link
                        to={`/projects/${project.slug}`}
                        aria-label={`Lihat studi kasus ${project.title}`}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] font-bold text-blueprint transition-colors hover:border-blueprint hover:bg-blueprint hover:text-white"
                      >
                        <BookOpen aria-hidden="true" className="h-3 w-3" />
                        <span>{isEn ? 'Case Study' : 'Studi Kasus'}</span>
                      </Link>

                      {project.githubRepo && project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Lihat repositori GitHub ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink transition-colors hover:border-blueprint-ink"
                        >
                          <SocialBrandLogo
                            label="GitHub"
                            className="h-3.5 w-3.5 rounded-full"
                          />
                          <span>{project.githubRepo.split('/')[1]}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Bottom Title + Primary Stretched Live Link + Circular Arrow Button */}
                  <div className="mt-3 flex flex-1 items-end justify-between gap-3 px-1 pt-1 pb-1">
                    <h3 className="max-w-[84%] font-display text-base leading-snug font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-[#9A3412] sm:text-[1.18rem]">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buka website ${project.title}`}
                          className="focus-visible:outline-none after:absolute after:inset-0 after:z-10 after:rounded-[1.5rem] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-lime sm:after:rounded-[1.75rem]"
                        >
                          {displayTitle}
                        </a>
                      ) : (
                        <Link
                          to={`/projects/${project.slug}`}
                          aria-label={`Buka studi kasus ${project.title}`}
                          className="focus-visible:outline-none after:absolute after:inset-0 after:z-10 after:rounded-[1.5rem] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-lime sm:after:rounded-[1.75rem]"
                        >
                          {displayTitle}
                        </Link>
                      )}
                    </h3>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blueprint-ink text-white transition-all duration-300 group-hover:bg-lime group-hover:text-blueprint-ink"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.article>
              );
            })}

            {/* 4th Companion Card in "Semua" / "All" View with Matching Domain Badge & 2-Tier Pills */}
            {activeCategory === 'Semua' ? (
              <motion.article
                key="github-archive-card"
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97 }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                className="gsap-project-card group relative flex flex-col rounded-[1.5rem] bg-surface p-3 shadow-[0_12px_34px_-12px_rgba(9,19,34,0.14)] ring-1 ring-black/[0.06] transition-shadow duration-300 hover:shadow-[0_24px_48px_-14px_rgba(9,19,34,0.22)] sm:rounded-[1.75rem] sm:p-4"
              >
                <a
                  href={`${githubUrl}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jelajahi seluruh repositori GitHub Muhammad Mariffatur Rizky"
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-xl bg-blueprint-ink ring-1 ring-black/[0.08] sm:rounded-2xl">
                    <img
                      src="/projects/github-repos.webp"
                      alt={
                        isEn
                          ? 'Live GitHub repositories page of mariffaturrizky1-wq'
                          : 'Tampilan asli halaman repositori GitHub mariffaturrizky1-wq'
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />

                    <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-blueprint-ink/88 px-3 py-1 font-mono text-[10px] font-bold text-white shadow-md backdrop-blur-sm">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
                      />
                      <span>github.com/mariffaturrizky1-wq</span>
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2 px-1">
                    <div className="flex flex-wrap gap-1.5">
                      {(isEn
                        ? ['GitHub', 'Open Source', 'Public Code']
                        : ['GitHub', 'Open Source', 'Kode Publik']
                      ).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-semibold text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                        <SocialBrandLogo
                          label="GitHub"
                          className="h-3.5 w-3.5 rounded-full"
                        />
                        <span>7+ Repositories</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-1 items-end justify-between gap-3 px-1 pt-1 pb-1">
                    <h3 className="max-w-[84%] font-display text-base leading-snug font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-blueprint sm:text-[1.18rem]">
                      {isEn
                        ? 'All GitHub Repositories & Code Experiments'
                        : 'Arsip Repositori & Eksperimen Lainnya di GitHub'}
                    </h3>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blueprint-ink text-white transition-all duration-300 group-hover:bg-lime group-hover:text-blueprint-ink">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              </motion.article>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
