import { ArrowLeft, Compass } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section
        aria-labelledby="not-found-heading"
        className="bg-blueprint-grid -mt-18 flex min-h-[82vh] flex-col justify-center px-6 pt-28 pb-24 text-white"
      >
        <div className="mx-auto w-full max-w-3xl rounded-[2.25rem] border-2 border-white/45 bg-blueprint-ink/35 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
          <p className="inline-block rounded-full bg-lime px-4 py-1 font-mono text-xs font-extrabold tracking-[0.18em] text-blueprint-ink uppercase tabular-nums">
            404 // HALAMAN TIDAK DITEMUKAN
          </p>

          <h1
            id="not-found-heading"
            className="mt-5 font-display text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-white"
          >
            Halaman atau proyek yang Anda cari tidak tersedia.
          </h1>

          <p className="mx-auto mt-4 max-w-[54ch] text-base leading-relaxed text-white/85 sm:text-lg">
            Tautan mungkin telah berubah atau alamat URL salah diketik. Silakan
            kembali ke beranda atau telusuri daftar studi kasus di galeri karya.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" to="/">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Button>

            <Button variant="dark-pill" to="/#work">
              <Compass aria-hidden="true" className="h-4 w-4 text-lime" />
              <span>Lihat Galeri Karya</span>
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
