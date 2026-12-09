import {
  CheckCircle2,
  Eye,
  GraduationCap,
  MapPin,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';

interface CaseStudyPlaygroundProps {
  slug: string;
}

/* ============================================================================
 * 1. WebGIS Bengkel Spatial Filter & API Coordinate Simulator (gis_bengkel)
 * ============================================================================ */
interface DemoWorkshop {
  id: number;
  name: string;
  wilayah: 'Bumiayu' | 'Paguyangan';
  kategori: 'Motor' | 'Mobil';
  layanan: string;
  lat: number;
  lng: number;
}

const WORKSHOPS: readonly DemoWorkshop[] = [
  {
    id: 1,
    name: 'Bengkel Maju Jaya Motor',
    wilayah: 'Bumiayu',
    kategori: 'Motor',
    layanan: 'Servis Injeksi & Ganti Oli',
    lat: -7.2564,
    lng: 109.0061,
  },
  {
    id: 2,
    name: 'Prima Auto Service Mobil',
    wilayah: 'Bumiayu',
    kategori: 'Mobil',
    layanan: 'Spooring, Balancing & Tune Up',
    lat: -7.2518,
    lng: 109.0114,
  },
  {
    id: 3,
    name: 'Karya Mandiri Motor',
    wilayah: 'Paguyangan',
    kategori: 'Motor',
    layanan: 'Kelistrikan & Ban Tubeless',
    lat: -7.2942,
    lng: 109.0358,
  },
  {
    id: 4,
    name: 'Berkah Jaya Mobil',
    wilayah: 'Paguyangan',
    kategori: 'Mobil',
    layanan: 'Mesin Diesel & AC Mobil',
    lat: -7.2889,
    lng: 109.0295,
  },
];

function WebGisBengkelPlayground() {
  const [wilayahFilter, setWilayahFilter] = useState<
    'Semua' | 'Bumiayu' | 'Paguyangan'
  >('Semua');
  const [kategoriFilter, setKategoriFilter] = useState<
    'Semua' | 'Motor' | 'Mobil'
  >('Semua');
  const [selectedId, setSelectedId] = useState<number>(1);

  const filteredWorkshops = useMemo(() => {
    return WORKSHOPS.filter((item) => {
      const matchWilayah =
        wilayahFilter === 'Semua' || item.wilayah === wilayahFilter;
      const matchKategori =
        kategoriFilter === 'Semua' || item.kategori === kategoriFilter;
      return matchWilayah && matchKategori;
    });
  }, [kategoriFilter, wilayahFilter]);

  const activeWorkshop =
    filteredWorkshops.find((w) => w.id === selectedId) ??
    filteredWorkshops[0] ??
    WORKSHOPS[0];

  const apiPayload = useMemo(
    () =>
      JSON.stringify(
        {
          endpoint: 'GET /api/bengkel',
          filter: {
            wilayah: wilayahFilter.toLowerCase(),
            kategori: kategoriFilter.toLowerCase(),
          },
          total_titik: filteredWorkshops.length,
          selected_marker: {
            nama: activeWorkshop.name,
            koordinat: [activeWorkshop.lat, activeWorkshop.lng],
            layanan: activeWorkshop.layanan,
          },
        },
        null,
        2,
      ),
    [activeWorkshop, filteredWorkshops.length, kategoriFilter, wilayahFilter],
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/80">
            <SlidersHorizontal
              aria-hidden="true"
              className="h-3.5 w-3.5 text-lime"
            />
            <span>Wilayah:</span>
          </span>
          {(['Semua', 'Bumiayu', 'Paguyangan'] as const).map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={wilayahFilter === w}
              onClick={() => setWilayahFilter(w)}
              className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-xs font-extrabold transition-colors ${
                wilayahFilter === w
                  ? 'bg-lime text-blueprint-ink'
                  : 'border border-white/20 bg-white/10 text-white hover:border-lime'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-white/80">Kategori:</span>
          {(['Semua', 'Motor', 'Mobil'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kategoriFilter === k}
              onClick={() => setKategoriFilter(k)}
              className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-xs font-extrabold transition-colors ${
                kategoriFilter === k
                  ? 'bg-lime text-blueprint-ink'
                  : 'border border-white/20 bg-white/10 text-white hover:border-lime'
              }`}
            >
              Bengkel {k}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {filteredWorkshops.map((item) => {
            const isSelected = item.id === activeWorkshop.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-lime bg-blueprint-ink/90'
                    : 'border-white/20 bg-blueprint-ink/55 hover:border-lime/60'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-lime">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{item.wilayah}</span>
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white">
                    {item.kategori}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-sm font-extrabold text-white">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-white/75">{item.layanan}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-white/20 bg-blueprint-ink/85 p-4 lg:col-span-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-xs text-lime">
          <span>CI4 WEBGIS API PAYLOAD</span>
          <span data-testid="webgis-count-badge" className="text-white/80">
            {filteredWorkshops.length} TITIK AKTIF
          </span>
        </div>
        <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-white/90">
          <code>{apiPayload}</code>
        </pre>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. PPDB Online Matching Jurusan & Validasi Berkas Simulator (ppdb_inf25)
 * ============================================================================ */
type BerkasStatus = 'Menunggu Validasi' | 'Perlu Perbaikan' | 'Lolos Validasi';

function PpdbMatchingPlayground() {
  const [codingScore, setCodingScore] = useState(88);
  const [networkScore, setNetworkScore] = useState(76);
  const [designScore, setDesignScore] = useState(72);
  const [berkasStatus, setBerkasStatus] =
    useState<BerkasStatus>('Lolos Validasi');

  const recommendation = useMemo(() => {
    if (codingScore >= networkScore && codingScore >= designScore) {
      return {
        code: 'RPL',
        name: 'Rekayasa Perangkat Lunak',
        match: codingScore,
        reason:
          'Unggul pada logika algoritma, pemrograman web, dan rekayasa sistem.',
      };
    }
    if (networkScore >= codingScore && networkScore >= designScore) {
      return {
        code: 'TKJ',
        name: 'Teknik Komputer & Jaringan',
        match: networkScore,
        reason:
          'Unggul pada administrasi server, topologi jaringan, dan infrastruktur.',
      };
    }
    return {
      code: 'DKV',
      name: 'Desain Komunikasi Visual',
      match: designScore,
      reason:
        'Unggul pada komposisi antarmuka visual, ilustrasi digital, dan tipografi.',
    };
  }, [codingScore, designScore, networkScore]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div>
          <div className="flex justify-between font-mono text-xs text-white/90">
            <label htmlFor="score-coding">Minat Logika &amp; Pemrograman</label>
            <span className="font-bold text-lime">{codingScore}</span>
          </div>
          <input
            id="score-coding"
            type="range"
            min={50}
            max={100}
            value={codingScore}
            onChange={(e) => setCodingScore(Number(e.target.value))}
            className="mt-1.5 w-full accent-lime"
          />
        </div>

        <div>
          <div className="flex justify-between font-mono text-xs text-white/90">
            <label htmlFor="score-network">
              Minat Jaringan &amp; Infrastruktur
            </label>
            <span className="font-bold text-lime">{networkScore}</span>
          </div>
          <input
            id="score-network"
            type="range"
            min={50}
            max={100}
            value={networkScore}
            onChange={(e) => setNetworkScore(Number(e.target.value))}
            className="mt-1.5 w-full accent-lime"
          />
        </div>

        <div>
          <div className="flex justify-between font-mono text-xs text-white/90">
            <label htmlFor="score-design">Minat Desain &amp; Multimedia</label>
            <span className="font-bold text-lime">{designScore}</span>
          </div>
          <input
            id="score-design"
            type="range"
            min={50}
            max={100}
            value={designScore}
            onChange={(e) => setDesignScore(Number(e.target.value))}
            className="mt-1.5 w-full accent-lime"
          />
        </div>

        <div className="pt-2">
          <p className="font-mono text-xs text-white/80">
            Simulasi Status Verifikasi Admin PPDB:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                'Menunggu Validasi',
                'Perlu Perbaikan',
                'Lolos Validasi',
              ] as const
            ).map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={berkasStatus === status}
                onClick={() => setBerkasStatus(status)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-extrabold transition-colors ${
                  berkasStatus === status
                    ? 'bg-lime text-blueprint-ink'
                    : 'border border-white/20 bg-white/10 text-white hover:border-lime'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-white/20 bg-blueprint-ink/85 p-5 lg:col-span-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-lime uppercase">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Hasil MatchingJurusan.php</span>
          </span>

          <p
            data-testid="ppdb-recommended-major"
            className="mt-3 font-display text-xl font-extrabold text-white"
          >
            {recommendation.code} — {recommendation.name}
          </p>
          <p className="mt-1 font-mono text-xs text-lime">
            Skor Kecocokan: {recommendation.match}%
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/80">
            {recommendation.reason}
          </p>
        </div>

        <div className="mt-5 border-t border-white/15 pt-3.5 font-mono text-xs">
          <span className="text-white/70">Status Pendaftaran: </span>
          <span className="inline-flex items-center gap-1 font-bold text-lime">
            <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{berkasStatus}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. Portal Akademik & CMS Pengumuman Web Sekolah Simulator (web-proto)
 * ============================================================================ */
interface SchoolAnnouncement {
  id: number;
  kategori: string;
  judul: string;
  published: boolean;
}

const INITIAL_ANNOUNCEMENTS: readonly SchoolAnnouncement[] = [
  {
    id: 1,
    kategori: 'Akademik',
    judul: 'Jadwal Ujian Akhir Semester Genap 2026',
    published: true,
  },
  {
    id: 2,
    kategori: 'Kesiswaan',
    judul: 'Pendaftaran Ekstrakurikuler Sains & Robotik',
    published: true,
  },
  {
    id: 3,
    kategori: 'Pengumuman',
    judul: 'Rapat Wali Murid & Pembagian Rapor Digital',
    published: false,
  },
];

function WebSekolahCmsPlayground() {
  const [viewMode, setViewMode] = useState<'admin' | 'public'>('admin');
  const [announcements, setAnnouncements] = useState<SchoolAnnouncement[]>([
    ...INITIAL_ANNOUNCEMENTS,
  ]);
  const [newTitle, setNewTitle] = useState('');

  const togglePublish = (id: number) => {
    setAnnouncements((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, published: !item.published } : item,
      ),
    );
  };

  const handleAddAnnouncement = () => {
    const clean = newTitle.trim();
    if (!clean) {
      return;
    }
    setAnnouncements((prev) => [
      {
        id: Date.now(),
        kategori: 'Info Baru',
        judul: clean,
        published: true,
      },
      ...prev,
    ]);
    setNewTitle('');
  };

  const visibleItems =
    viewMode === 'admin'
      ? announcements
      : announcements.filter((a) => a.published);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={viewMode === 'admin'}
            onClick={() => setViewMode('admin')}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-extrabold transition-colors ${
              viewMode === 'admin'
                ? 'bg-lime text-blueprint-ink'
                : 'border border-white/25 bg-white/10 text-white hover:border-lime'
            }`}
          >
            Panel Admin CMS Laravel
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'public'}
            onClick={() => setViewMode('public')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-extrabold transition-colors ${
              viewMode === 'public'
                ? 'bg-lime text-blueprint-ink'
                : 'border border-white/25 bg-white/10 text-white hover:border-lime'
            }`}
          >
            <Eye aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Pratinjau Portal Publik Siswa</span>
          </button>
        </div>

        <span className="font-mono text-xs text-lime">
          {announcements.filter((a) => a.published).length} Pengumuman Tayang
        </span>
      </div>

      {viewMode === 'admin' ? (
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            aria-label="Judul pengumuman sekolah baru"
            placeholder="Tulis pengumuman akademik baru..."
            className="w-full rounded-2xl border border-white/25 bg-blueprint-ink/70 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-lime focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddAnnouncement}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-lime px-4 py-2.5 font-mono text-xs font-extrabold text-blueprint-ink transition-colors hover:bg-lime-hover"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Tambah Konten</span>
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-white/20 bg-blueprint-ink/75 p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-lime">
                  <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{item.kategori}</span>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                    item.published
                      ? 'bg-lime/20 text-lime'
                      : 'bg-white/10 text-white/60'
                  }`}
                >
                  {item.published ? 'TAYANG' : 'DRAFT'}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-bold text-white">
                {item.judul}
              </p>
            </div>

            {viewMode === 'admin' ? (
              <button
                type="button"
                onClick={() => togglePublish(item.id)}
                className="mt-4 cursor-pointer self-start rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] font-semibold text-white transition-colors hover:border-lime hover:text-lime"
              >
                {item.published ? 'Jadikan Draft' : 'Publikasikan'}
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyPlayground({ slug }: CaseStudyPlaygroundProps) {
  return (
    <section
      aria-labelledby="case-playground-heading"
      data-testid="case-study-playground"
      className="bg-blueprint-grid mt-12 rounded-3xl border border-blueprint p-6 text-white shadow-xl sm:p-9"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1 font-mono text-xs font-extrabold text-blueprint-ink uppercase">
            <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Interactive Sandbox</span>
          </span>
          <h2
            id="case-playground-heading"
            className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white"
          >
            Simulasi Fitur Langsung di Browser
          </h2>
        </div>

        <p className="font-mono text-xs text-white/75">
          CLIENT-SIDE DEMO · TANPA RELOAD
        </p>
      </div>

      {slug === 'webgis-bengkel' ? (
        <WebGisBengkelPlayground />
      ) : slug === 'ppdb-online' ? (
        <PpdbMatchingPlayground />
      ) : (
        <WebSekolahCmsPlayground />
      )}
    </section>
  );
}
