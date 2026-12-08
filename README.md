# Portofolio Interaktif — Muhammad Mariffatur Rizky (`MMR.`)

Web portofolio personal berbasis **React 19**, **TypeScript**, **Tailwind CSS v4**, dan **Framer Motion** dengan pendekatan visual **Obsidian Editorial Craft** (anti-AI slop), kartu ID profil 3D interaktif yang dapat ditarik & mengayun, galeri studi kasus dengan filter kategori, serta formulir kontak tervalidasi (Formspree).

## Fitur Utama
- **Interactive 3D Lanyard Profile Card**: Kartu foto profil 3D dengan fisika ayunan pegas (*spring-pendulum*), efek *depth counter-parallax* pada foto, pantulan cahaya kursor, dukungan tarik-lepas (*drag & swing*), serta kontrol tombol panah keyboard.
- **Selected Works & Studi Kasus (`/projects/:slug`)**: Grid editorial asimetris 12-kolom, filter kategori aksesibel (`aria-pressed`), efek *3D tilt* pada kartu karya, dan halaman studi kasus lengkap (*Challenge*, *Solution*, *Impact*, navigasi proyek sebelumnya/berikutnya, & fallback 404).
- **Tentang, Timeline Pengalaman & Matriks Keahlian**: Bio ringkas, tabel perjalanan teknis minimalis bergaris `1px`, dan 4 kelompok keahlian terstruktur.
- **Formulir Kontak Minimalis (Formspree)**: Validasi client-side, proteksi *honeypot* anti-spam, salin email cepat ke clipboard, serta fallback draf `mailto:` ramah saat `VITE_FORMSPREE_ID` belum diisi.
- **Aksesibilitas & Performa**: Menghormati `prefers-reduced-motion`, navigasi keyboard penuh (`skip-to-content`, `:focus-visible`, `Escape` menu mobile), kontras warna WCAG AA, dan code-splitting vendor produksi.

## Persiapan & Perintah Pengembangan

1. **Instal dependensi**:
   ```bash
   npm install
   ```

2. **Konfigurasi environment variable** (opsional untuk pengiriman langsung ke Formspree):
   Salin `.env.example` menjadi `.env` lalu isi ID formulir Formspree Anda:
   ```env
   VITE_FORMSPREE_ID=id_formspree_anda
   ```

3. **Jalankan server pengembangan**:
   ```bash
   npm run dev
   ```

4. **Pemeriksaan kualitas & produksi**:
   ```bash
   npx tsc --noEmit   # Typecheck TypeScript ketat
   npm run lint       # Pemeriksaan ESLint
   npm test           # Unit & integration test (Vitest + Testing Library)
   npm run build      # Build produksi ke folder dist/
   ```
