import { ArrowUpRight, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECT_CATEGORIES, projects } from '../../data/projects';
import type { ProjectCategory } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import { SectionHeading } from '../ui/SectionHeading';
import { Tag } from '../ui/Tag';
import { TiltCard } from '../ui/TiltCard';

type FilterOption = 'Semua' | ProjectCategory;

const FILTER_OPTIONS: readonly FilterOption[] = [
  'Semua',
  ...PROJECT_CATEGORIES,
] as const;

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Non-template Magazine Spotlight + Staggered Asymmetric Bento Hierarchy:
 * - Card 0 (when showing multiple items): Full-width 12-column horizontal split spotlight card
 * - Subsequent cards: Asymmetric 6/6 staggered & 12-col horizontal split rhythm
 */
export function WorkGallerySection() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('Semua');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const totalFormatted = String(projects.length).padStart(2, '0');

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-sheet-grid relative z-20 -mt-12 scroll-mt-20 rounded-t-[2.5rem] border-t border-b border-border pt-18 pb-24 shadow-[0_-20px_50px_rgba(4,25,22,0.14)] lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6 xl:pr-20">
        {/* Asymmetric Header + Floating Filter Dock */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="Karya Terpilih"
              headingId="work-heading"
              title="Studi Kasus & Arsitektur Web"
              description="Rangkaian proyek aplikasi web full-stack, implementasi pola MVC, hingga simulasi algoritma kriptografi di sisi klien."
            />
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <p
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-medium text-muted shadow-2xs tabular-nums"
            >
              <span>Menampilkan</span>
              <span className="rounded-full bg-lime px-2 py-0.5 font-bold text-blueprint-ink">
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <span>/ {totalFormatted} Proyek</span>
            </p>

            {/* Compact Capsule Filter Toolbar */}
            <div
              role="toolbar"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap items-center gap-2 lg:justify-end"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'Semua'
                    ? projects.length
                    : projects.filter((item) => item.category === category)
                        .length;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
                      isActive
                        ? 'border-blueprint bg-blueprint text-white shadow-md'
                        : 'border-border bg-surface text-muted shadow-2xs hover:border-blueprint/45 hover:text-ink',
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums',
                        isActive
                          ? 'bg-lime text-blueprint-ink'
                          : 'bg-surface-elevated text-muted',
                      )}
                    >
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Non-Template Editorial Showcase Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isHorizontalSpotlight =
                idx === 0 || (filteredProjects.length === 4 && idx === 3);
              const isStaggerOffset =
                filteredProjects.length >= 3 && idx === 2;

              return (
                <motion.article
                  key={project.slug}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 20 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                  className={cn(
                    'flex',
                    isHorizontalSpotlight
                      ? 'lg:col-span-12'
                      : 'lg:col-span-6',
                    isStaggerOffset ? 'lg:mt-8' : '',
                  )}
                >
                  <TiltCard
                    maxTilt={isHorizontalSpotlight ? 3.5 : 5}
                    glare
                    className={cn(
                      'group flex h-full w-full overflow-hidden rounded-3xl border p-4 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-6',
                      idx === 0
                        ? 'bg-blueprint-grid border-blueprint text-white'
                        : 'border-border bg-surface text-ink hover:border-blueprint/50',
                    )}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      aria-label={`Lihat studi kasus ${project.title}`}
                      className={cn(
                        'flex h-full w-full gap-6',
                        isHorizontalSpotlight
                          ? 'flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-8'
                          : 'flex-col',
                      )}
                    >
                      {/* Cover Artwork Column */}
                      <div
                        className={cn(
                          isHorizontalSpotlight
                            ? idx === 3
                              ? 'lg:order-2 lg:col-span-6'
                              : 'lg:col-span-7'
                            : 'w-full',
                        )}
                      >
                        <div
                          className={cn(
                            'relative aspect-[16/10] w-full overflow-hidden rounded-2xl border bg-blueprint-ink',
                            idx === 0 ? 'border-white/25' : 'border-border',
                          )}
                        >
                          <img
                            src={project.coverImage}
                            alt={`Ilustrasi arsitektur ${project.title}`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />

                          {idx === 0 ? (
                            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-extrabold text-blueprint-ink shadow-md">
                              <Sparkles
                                aria-hidden="true"
                                className="h-3 w-3"
                              />
                              <span>UNGGULAN</span>
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {/* Narrative & Metadata Column */}
                      <div
                        className={cn(
                          'flex flex-1 flex-col justify-between',
                          isHorizontalSpotlight
                            ? idx === 3
                              ? 'lg:order-1 lg:col-span-6'
                              : 'lg:col-span-5'
                            : '',
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2">
                              <span
                                className={cn(
                                  'rounded-full px-2.5 py-0.5 font-mono text-xs font-extrabold tabular-nums',
                                  idx === 0
                                    ? 'bg-lime text-blueprint-ink'
                                    : 'bg-blueprint text-white',
                                )}
                              >
                                {project.index}
                              </span>
                              <span
                                className={cn(
                                  'font-mono text-xs font-semibold',
                                  idx === 0 ? 'text-white/85' : 'text-muted',
                                )}
                              >
                                {project.category}
                              </span>
                            </span>
                            <span
                              className={cn(
                                'rounded-full border px-3 py-0.5 font-mono text-xs font-medium tabular-nums',
                                idx === 0
                                  ? 'border-white/25 bg-white/10 text-white'
                                  : 'border-border bg-surface-elevated text-ink',
                              )}
                            >
                              {project.year}
                            </span>
                          </div>

                          <p
                            className={cn(
                              'mt-4 font-mono text-xs font-bold tracking-wider uppercase',
                              idx === 0 ? 'text-lime' : 'text-blueprint',
                            )}
                          >
                            {project.role}
                          </p>

                          <h3
                            className={cn(
                              'mt-1.5 font-display text-2xl leading-snug font-extrabold tracking-tight transition-colors duration-200 sm:text-3xl',
                              idx === 0
                                ? 'text-white group-hover:text-lime'
                                : 'text-ink group-hover:text-blueprint',
                            )}
                          >
                            {project.title}
                          </h3>

                          <p
                            className={cn(
                              'mt-3 text-sm leading-relaxed sm:text-base',
                              idx === 0 ? 'text-white/85' : 'text-muted',
                            )}
                          >
                            {project.summary}
                          </p>
                        </div>

                        <div
                          className={cn(
                            'mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5',
                            idx === 0 ? 'border-white/15' : 'border-border',
                          )}
                        >
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) =>
                              idx === 0 ? (
                                <span
                                  key={tag}
                                  className="inline-flex items-center rounded-full border border-white/20 bg-white/12 px-3 py-1 font-mono text-xs font-medium text-white"
                                >
                                  {tag}
                                </span>
                              ) : (
                                <Tag key={tag}>{tag}</Tag>
                              ),
                            )}
                          </div>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blueprint-ink/15 bg-lime px-4 py-1.5 font-mono text-xs font-extrabold text-blueprint-ink shadow-xs transition-transform duration-200 group-hover:translate-x-0.5">
                            <span>Studi Kasus</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </TiltCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
