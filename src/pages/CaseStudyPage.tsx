import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { CaseStudyPlayground } from '../components/sections/CaseStudyPlayground';
import { SocialBrandLogo } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { usePortfolioUI } from '../context/PortfolioUIContext';
import { getBeachPreset } from '../data/backgrounds';
import { profile } from '../data/profile';
import { PROJECT_CATEGORY_LABELS_EN, projects } from '../data/projects';
import { useGitHubRepoStats } from '../hooks/useGitHubRepoStats';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale } = usePortfolioUI();
  const isEn = locale === 'en';
  const cliffsWallpaper = getBeachPreset('cliffs');

  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
  const repoStats = useGitHubRepoStats(project?.githubRepo);

  useEffect(() => {
    if (!project) {
      return;
    }
    const previousTitle = document.title;
    document.title = `${project.title} — ${profile.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const totalFormatted = String(projects.length).padStart(2, '0');
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const prevProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];

  return (
    <PageTransition key={project.slug}>
      <article className="bg-sheet-grid pb-24 lg:pb-32">
        {/* Coastal Beach Background Case Study Hero Header */}
        <header className="bg-blueprint-grid relative -mt-18 overflow-hidden pt-28 pb-24 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <img
              src={cliffsWallpaper.imageUrl}
              alt=""
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{ background: cliffsWallpaper.heroOverlayStyle }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 xl:pr-20">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <Link
                to="/#work"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-blueprint-ink/40 px-4 py-2 font-mono text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:border-lime hover:text-lime"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="h-4 w-4 text-lime transition-transform duration-200 group-hover:-translate-x-1"
                />
                <span>Kembali ke Galeri</span>
              </Link>

              <span className="rounded-full border border-white/20 bg-white/12 px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-white uppercase tabular-nums">
                STUDI KASUS //{' '}
                <span className="text-lime">{project.index}</span> DARI{' '}
                {totalFormatted}
              </span>
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-lime px-3.5 py-1 font-mono text-xs font-extrabold text-blueprint-ink">
                  {isEn
                    ? PROJECT_CATEGORY_LABELS_EN[project.category]
                    : project.category}
                </span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold text-white tabular-nums">
                  {isEn ? `YEAR ${project.year}` : `TAHUN ${project.year}`}
                </span>
                {project.githubRepo ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-blueprint-ink/55 px-3.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-xs">
                    <SocialBrandLogo
                      label="GitHub"
                      className="h-3.5 w-3.5 rounded-full bg-white p-0.5"
                    />
                    <span>{project.githubRepo}</span>
                    {repoStats?.language ? (
                      <span className="text-lime">· {repoStats.language}</span>
                    ) : null}
                  </span>
                ) : null}
              </div>

              <h1 className="mt-5 max-w-4xl font-display text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-white drop-shadow-[0_4px_0_rgba(7,16,36,0.2)]">
                {isEn ? (project.titleEn ?? project.title) : project.title}
              </h1>

              <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-white/88 sm:text-xl">
                {isEn
                  ? (project.summaryEn ?? project.summary)
                  : project.summary}
              </p>

              {project.liveUrl || project.repoUrl ? (
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {project.liveUrl ? (
                    <Button
                      variant="primary"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Buka Live Demo</span>
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  ) : null}

                  {project.repoUrl ? (
                    <Button
                      variant={project.liveUrl ? 'dark-pill' : 'primary'}
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialBrandLogo
                        label="GitHub"
                        className="h-4.5 w-4.5 rounded-full bg-white p-0.5"
                      />
                      <span>Lihat Repository</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {/* Rising Rounded Bento Case Study Body */}
        <div className="bg-sheet-grid relative z-10 -mt-12 rounded-t-[2.5rem] border-t border-border pt-12">
          <div className="mx-auto max-w-7xl px-6 xl:pr-20">
            {/* 4-Column Metadata Bento Bar */}
            <dl className="grid grid-cols-1 gap-4 rounded-3xl border border-border bg-surface p-6 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="font-mono text-xs font-semibold tracking-wider text-blueprint uppercase">
                  Peran
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-ink">
                  {project.role}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-semibold tracking-wider text-blueprint uppercase">
                  Tahun
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-bold text-ink tabular-nums">
                  {project.year}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-semibold tracking-wider text-blueprint uppercase">
                  Kategori
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-ink">
                  {project.category}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-semibold tracking-wider text-blueprint uppercase">
                  Teknologi Utama
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </dd>
              </div>
            </dl>

            {/* Primary Cover Artwork Frame */}
            <figure className="mt-10 rounded-3xl border border-border bg-surface p-4 shadow-sm sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated">
                <img
                  src={project.coverImage}
                  alt={`Tampilan asli website ${project.title}`}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-xs text-muted tabular-nums">
                <span>SKEMA ARSITEKTUR // {project.title.toUpperCase()}</span>
                <span className="font-semibold text-blueprint">
                  FIG. {project.index}.1
                </span>
              </figcaption>
            </figure>

            {/* Case Study Narrative Bento Cards: Challenge, Solution, Impact */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <section
                aria-labelledby="case-challenge-heading"
                className="rounded-3xl border border-border bg-surface p-7 shadow-xs sm:p-8 lg:col-span-6"
              >
                <span className="inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-bold text-blueprint uppercase tabular-nums">
                  01 // Challenge
                </span>
                <h2
                  id="case-challenge-heading"
                  className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink"
                >
                  Tantangan Masalah
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {isEn
                    ? (project.challengeEn ?? project.challenge)
                    : project.challenge}
                </p>
              </section>

              <section
                aria-labelledby="case-solution-heading"
                className="rounded-3xl border border-border bg-surface p-7 shadow-xs sm:p-8 lg:col-span-6"
              >
                <span className="inline-block rounded-full bg-lime px-3 py-1 font-mono text-xs font-extrabold text-blueprint-ink uppercase tabular-nums">
                  02 // Solution
                </span>
                <h2
                  id="case-solution-heading"
                  className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink"
                >
                  Pendekatan &amp; Solusi
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {isEn
                    ? (project.solutionEn ?? project.solution)
                    : project.solution}
                </p>
              </section>

              <section
                aria-labelledby="case-impact-heading"
                className="bg-blueprint-grid rounded-3xl border border-blueprint p-7 text-white shadow-lg sm:p-9 lg:col-span-12"
              >
                <span className="inline-block rounded-full bg-lime px-3 py-1 font-mono text-xs font-extrabold text-blueprint-ink uppercase tabular-nums">
                  03 // Impact
                </span>
                <h2
                  id="case-impact-heading"
                  className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white"
                >
                  Hasil &amp; Dampak
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {(isEn
                    ? (project.impactEn ?? project.impact)
                    : project.impact
                  ).map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-start gap-4 rounded-2xl border border-white/20 bg-blueprint-ink/35 p-5 text-base leading-relaxed text-white/95 backdrop-blur-xs"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime font-mono text-xs font-extrabold text-blueprint-ink tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Interactive Live Engineering Playground */}
            <CaseStudyPlayground slug={project.slug} />

            {project.gallery.length > 1 ? (
              <section
                aria-label="Galeri tangkapan layar tambahan"
                className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {project.gallery.slice(1).map((imageSrc, idx) => (
                  <figure
                    key={imageSrc}
                    className="rounded-3xl border border-border bg-surface p-4 shadow-xs"
                  >
                    <img
                      src={imageSrc}
                      alt={`Galeri ${project.title} bagian ${idx + 2}`}
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-2xl border border-border bg-blueprint-ink object-cover"
                    />
                  </figure>
                ))}
              </section>
            ) : null}

            {/* Prev / Next Case Study Cards */}
            <nav
              aria-label="Navigasi antar studi kasus"
              className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {prevProject ? (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-blueprint hover:shadow-md lg:col-span-5"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-muted uppercase">
                    <ArrowLeft
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-blueprint transition-transform group-hover:-translate-x-1"
                    />
                    <span>Proyek Sebelumnya ({prevProject.index})</span>
                  </span>
                  <span className="mt-4 font-display text-xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-blueprint">
                    {prevProject.title}
                  </span>
                </Link>
              ) : null}

              {nextProject ? (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-blueprint hover:shadow-md lg:col-span-7"
                >
                  <span className="inline-flex items-center justify-between font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
                    <span>Proyek Berikutnya ({nextProject.index})</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-blueprint">
                    {nextProject.title}
                  </span>
                </Link>
              ) : null}
            </nav>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
              <Button variant="secondary" to="/#work">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Kembali ke Galeri Karya</span>
              </Button>

              <Button variant="primary" to="/#contact">
                <Mail aria-hidden="true" className="h-4 w-4" />
                <span>Tertarik Berkolaborasi? Hubungi Saya</span>
              </Button>
            </div>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
