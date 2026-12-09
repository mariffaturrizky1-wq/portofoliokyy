import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileText,
  Rocket,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { getBeachPreset } from '../../data/backgrounds';
import { profile } from '../../data/profile';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';

interface ExecutivePillar {
  id: string;
  index: string;
  icon: ReactNode;
  titleId: string;
  titleEn: string;
  bodyId: string;
  bodyEn: string;
  proofId: string;
  proofEn: string;
}

const EXECUTIVE_PILLARS: readonly ExecutivePillar[] = [
  {
    id: 'proven-delivery',
    index: '01',
    icon: <Rocket aria-hidden="true" className="h-5 w-5" />,
    titleId: 'Proyeknya Selesai Sampai Online',
    titleEn: 'Projects Actually Shipped Online',
    bodyId:
      'Saya terbiasa menuntaskan website sampai tahap upload ke hosting dan pasang database, jadi hasilnya bisa langsung dibuka lewat link oleh pengguna beneran.',
    bodyEn:
      'I finish what I start—taking web apps all the way through cloud hosting and database setup so real people can open and use them right away.',
    proofId: '3 Website Aktif di Vercel & InfinityFree',
    proofEn: '3 Live Sites on Vercel & InfinityFree',
  },
  {
    id: 'business-impact',
    index: '02',
    icon: <Building2 aria-hidden="true" className="h-5 w-5" />,
    titleId: 'Berangkat dari Kebutuhan Nyata',
    titleEn: 'Built Around Practical Needs',
    bodyId:
      'Mulai dari absen QR sekolah yang kirim WA ke orang tua, pendaftaran siswa baru, sampai peta lokasi bengkel—fokusnya bikin urusan harian jadi lebih praktis di HP.',
    bodyEn:
      'From school QR attendance with WhatsApp parent alerts to online student admissions and workshop maps—focused on making daily tasks easier on mobile.',
    proofId: 'Web Sekolah, PPDB & Peta Lokasi',
    proofEn: 'School Portals, Admissions & Maps',
  },
  {
    id: 'coachable-execution',
    index: '03',
    icon: <Zap aria-hidden="true" className="h-5 w-5" />,
    titleId: 'Enak Diajak Diskusi & Cepat Belajar',
    titleEn: 'Easy to Work With & Coachable',
    bodyId:
      'Sebagai mahasiswa semester 5, saya sadar masih banyak yang perlu diasah. Karena itu saya terbuka sama masukan mentor/klien, rapi pakai Git, dan sigap mengerjakan revisi.',
    bodyEn:
      'As a 5th-semester student, I stay humble, welcome feedback from mentors or clients, keep my code organized in Git, and follow through reliably on revisions.',
    proofId: 'Siap Magang & Bantuan Proyek Web',
    proofEn: 'Ready for Internships & Web Projects',
  },
] as const;

export function ExecutiveValueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { locale, openResumeModal } = usePortfolioUI();
  const isEn = locale === 'en';
  const sunsetWallpaper = getBeachPreset('sunset');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from('.gsap-value-card', {
        y: 26,
        opacity: 0,
        duration: 0.58,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });

      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { yPercent: -6, scale: 1.1 },
          {
            yPercent: 10,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleScrollToContact = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('contact');
    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', '#contact');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="value"
      aria-labelledby="executive-value-heading"
      className="bg-blueprint-grid relative z-10 overflow-hidden scroll-mt-20 py-20 text-white lg:py-28"
    >
      {/* Beach Wallpaper #2 (Sunset Beach) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          ref={bgImageRef}
          src={sunsetWallpaper.imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-108 object-cover object-center will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{ background: sunsetWallpaper.showcaseOverlayStyle }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 xl:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-blueprint-ink/55 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-lime uppercase backdrop-blur-md sm:px-4 sm:text-xs">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-lime shadow-[0_0_8px_#FFC436]"
            />
            <span>
              {isEn
                ? '03 · WHY BRING ME ON BOARD'
                : '03 · KENAPA SAYA LAYAK DICOBA'}
            </span>
          </span>

          <h2
            id="executive-value-heading"
            className="mt-4 font-display text-[clamp(1.85rem,4.3vw,3.2rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:mt-5"
          >
            {isEn ? (
              <>
                Still growing, yet serious about{' '}
                <span className="font-serif font-normal text-lime italic">
                  shipping real work.
                </span>
              </>
            ) : (
              <>
                Masih terus belajar, tapi serius{' '}
                <span className="font-serif font-normal text-lime italic">
                  menyelesaikan sampai tuntas.
                </span>
              </>
            )}
          </h2>

          <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-base">
            {isEn
              ? 'Three practical things you can count on if I join your internship team or help build your organization’s website:'
              : 'Tiga hal sederhana yang saya pegang waktu ngerjain proyek website atau bergabung di tim magang:'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {EXECUTIVE_PILLARS.map((pillar) => (
            <motion.article
              key={pillar.id}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.25 }}
              className="gsap-value-card flex flex-col justify-between rounded-[1.6rem] border border-white/20 bg-white/96 p-6 text-ink shadow-[0_24px_60px_-18px_rgba(4,12,24,0.55)] backdrop-blur-md sm:rounded-[1.85rem] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blueprint-ink text-lime shadow-sm">
                    {pillar.icon}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-blueprint/60 tabular-nums">
                    {pillar.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg leading-snug font-extrabold tracking-tight text-ink sm:text-xl">
                  {isEn ? pillar.titleEn : pillar.titleId}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {isEn ? pillar.bodyEn : pillar.bodyId}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 font-mono text-xs font-bold text-blueprint">
                <CheckCircle2
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#B43E18]"
                />
                <span>{isEn ? pillar.proofEn : pillar.proofId}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Non-Stacking Single-Line Desktop CTA Bar + Full-Width Mobile Buttons */}
        <div className="mt-7 flex flex-col items-start justify-between gap-5 rounded-[1.6rem] border border-white/25 bg-blueprint-ink/78 p-5 backdrop-blur-xl sm:mt-8 sm:rounded-[1.85rem] sm:p-7 lg:flex-row lg:items-center">
          <div>
            <p className="font-display text-base font-extrabold text-white sm:text-xl">
              {isEn
                ? 'Need a Web Developer Intern or a clean website for your school/business?'
                : 'Sedang cari anak magang Web Developer atau butuh dibangunkan website?'}
            </p>
            <p className="mt-1 font-mono text-xs text-white/75">
              {isEn
                ? `${profile.location} · Usually replies within 24 hours`
                : `${profile.location} · Biasa membalas pesan di hari yang sama`}
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={openResumeModal}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 font-mono text-xs font-bold whitespace-nowrap text-white transition-colors hover:border-lime hover:text-lime"
            >
              <FileText aria-hidden="true" className="h-4 w-4 text-lime" />
              <span>{isEn ? 'View Resume' : 'Lihat CV Ringkas'}</span>
            </button>

            <a
              href="/#contact"
              onClick={handleScrollToContact}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-2.5 text-xs font-extrabold whitespace-nowrap text-blueprint-ink shadow-lg transition-colors hover:bg-lime-hover"
            >
              <span>{isEn ? 'Let’s Talk' : 'Ajak Ngobrol'}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
