import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { getBeachPreset } from '../../data/backgrounds';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';
import { useClipboard } from '../../hooks/useClipboard';
import { SocialBrandLogo } from '../ui/BrandLogo';

export function Footer() {
  const { copied, copy } = useClipboard();
  const { locale } = usePortfolioUI();
  const isEn = locale === 'en';
  const aerialWallpaper = getBeachPreset('aerial');
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-blueprint-grid relative overflow-hidden border-t border-white/15 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={aerialWallpaper.imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom"
        />
        <div
          className="absolute inset-0"
          style={{ background: aerialWallpaper.showcaseOverlayStyle }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-18 xl:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-blueprint-ink/40 p-1 backdrop-blur-sm">
              <span className="rounded-full bg-white px-3 py-1 font-display text-xs font-extrabold text-blueprint">
                {profile.monogram}
              </span>
              <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[11px] font-bold text-blueprint-ink">
                DEV
              </span>
            </div>

            <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-white/80">
              {profile.role} · {profile.location}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contactInfo.email}`}
                className="rounded-full border border-white/25 bg-blueprint-ink/45 px-5 py-2.5 font-mono text-xs font-medium text-white backdrop-blur-sm transition-colors hover:border-lime hover:text-lime"
              >
                {contactInfo.email}
              </a>

              <button
                type="button"
                onClick={() => {
                  void copy(contactInfo.email);
                }}
                aria-label="Salin alamat email ke clipboard"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-blueprint-ink/15 bg-lime px-4 py-2.5 font-mono text-xs font-bold text-blueprint-ink shadow-md transition-transform hover:-translate-y-0.5"
              >
                {copied ? (
                  <>
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{isEn ? 'Email Copied' : 'Email Disalin'}</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{isEn ? 'Copy Email' : 'Salin Email'}</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Alamat email berhasil disalin ke clipboard' : ''}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime uppercase">
              {isEn ? 'Channels & Social Media' : 'Kanal & Sosial Media'}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {contactInfo.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-between rounded-2xl border border-white/15 bg-blueprint-ink/35 px-4 py-2.5 text-sm font-medium text-white/90 backdrop-blur-xs transition-all hover:border-lime hover:bg-blueprint-ink/60 hover:text-lime"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <SocialBrandLogo
                        label={social.label}
                        logoUrl={social.logoUrl}
                        className="h-5 w-5 rounded-md bg-white p-0.5"
                      />
                      <span>{social.label}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-white/75 tabular-nums">
            &copy; {currentYear} {profile.name}.{' '}
            {isEn ? 'All rights reserved.' : 'Seluruh hak cipta dilindungi.'}
          </p>

          <button
            type="button"
            onClick={handleScrollTop}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-blueprint-ink/40 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-lime hover:text-lime"
          >
            <span>{isEn ? 'Back to Top' : 'Kembali ke Atas'}</span>
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 text-lime transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
