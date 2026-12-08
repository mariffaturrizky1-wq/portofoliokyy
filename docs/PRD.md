# PRD — Web Portofolio Interaktif 3D

> Product Requirements Document (MVP v2)

## 1. Tujuan & Ringkasan Masalah
Profesional kreatif dan developer frontend sering kesulitan menonjolkan karakter visual unik di tengah lautan portofolio berbasis template generik. MVP ini menyediakan web portofolio personal dengan pendekatan **"anti-AI slop"**: memadukan tipografi editorial yang tajam, interaksi 3D ringan berbasis WebGL, dan motion design yang presisi untuk membuktikan kualitas craftsmanship secara langsung.

## 2. Target Pengguna
- **Recruiter / Hiring Manager & Klien Potensial:** Ingin menilai kualitas teknis, selera visual, dan detail studi kasus dalam waktu singkat (<2 menit) lalu menghubungi pemilik portofolio dengan mudah.
- **Sesama Desainer & Developer Kreatif:** Menjelajahi interaksi 3D, animasi, dan detail teknis proyek.

## 3. Fitur Utama (In-Scope MVP)
1. **Navigation & Layout Editorial**
   - Header minimalis (logo/monogram, anchor link ke *Karya*, *Tentang & Skill*, *Kontak*, dan status ketersediaan kerja) + menu mobile yang halus.
   - Footer ringkas berisi link sosial media, email cepat (copy-to-clipboard), dan hak cipta.
2. **Hero Section 3D Interaktif**
   - Headline editorial kuat, subheadline singkat, CTA utama (*Lihat Karya* & *Hubungi Saya*), dan objek 3D interaktif (React Three Fiber) yang merespons pergerakan pointer/scroll.
   - Wajib memiliki **fallback visual 2D/CSS** otomatis untuk perangkat low-end, tanpa dukungan WebGL, atau saat `prefers-reduced-motion` aktif.
3. **Galeri Karya (Selected Works)**
   - Grid karya asimetris/editorial dengan filter kategori ringan (mis. *Semua*, *Web App*, *3D / Motion*, *UI System*).
   - Kartu proyek dengan transisi hover/3D tilt halus, tahun, role, dan tag teknologi.
4. **Halaman Detail Studi Kasus (`/projects/:slug`)**
   - Transisi halaman mulus dari galeri ke detail proyek.
   - Menampilkan ringkasan, peran & tahun, tantangan (*Challenge*), pendekatan/solusi (*Solution*), hasil/metrik (*Impact*), galeri visual, link Live Demo & Repository, serta navigasi ke proyek berikutnya dan tombol kembali ke galeri.
5. **Tentang & Keahlian (About & Skills)**
   - Ringkasan bio personal, pendekatan kerja, pengalaman singkat (timeline), dan daftar keahlian terkelompok (Frontend, Motion & 3D, UI/Design, Tooling).
6. **Formulir Kontak Minimalis**
   - Terintegrasi dengan layanan pihak ketiga (**Formspree**) via `VITE_FORMSPREE_ID` tanpa backend custom.
   - Validasi client-side (nama, email valid, pesan), field honeypot anti-spam, serta state UI lengkap (`idle`, `submitting`, `success`, `error`, dan fallback `mailto:` jika env belum dikonfigurasi).

## 4. Batasan Scope & Non-Goals (Apa yang Tidak Dibuat)
- **Tidak ada Backend Custom & Database:** Seluruh konten disimpan sebagai data TypeScript statis terstruktur di `src/data/`.
- **Tidak ada CMS / Admin Dashboard / Autentikasi:** Situs bersifat single-owner.
- **Tidak ada Fitur Blog / E-commerce / Komentar:** Fokus murni pada showcase portofolio & konversi kontak.
- **Tidak ada Dark/Light Mode Toggle:** Tema visual dikunci pada satu identitas desain (lihat `docs/design-system.md`) agar karakter visual konsisten.
- **Tidak ada SEO Kompleks:** Cukup meta tag dasar (`title`, `description`, OpenGraph dasar di `index.html`) tanpa SSR atau sitemap dinamis.

## 5. Model Data Konsep (`src/types/portfolio.ts`)
- **Profile:** `name`, `monogram`, `role`, `tagline`, `availability`, `location`, `bio[]`, `experience[]` (`company`, `role`, `period`, `highlight`)
- **Project:** `slug`, `index` (`"01"`), `title`, `category`, `year`, `role`, `summary`, `challenge`, `solution`, `impact[]`, `tags[]`, `coverImage`, `gallery[]`, `liveUrl?`, `repoUrl?`, `featured`
- **SkillGroup:** `category`, `items[]` (`name`, `level`, `icon?`)
- **ContactInfo:** `email`, `socialLinks[]` (`label`, `url`, `handle`)

## 6. Urutan Milestone & Acceptance Criteria (Definition of Done)

### Milestone 1 — Foundation & Design Tokens
- Setup Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + R3F + React Router + Vitest.
- Konfigurasi font, warna, dan token desain dari `docs/design-system.md`.
- Struktur folder sesuai `docs/architecture.md` + data awal di `src/data/` dari `docs/content-brief.md`.
- **DoD:** `npx tsc --noEmit`, `npm run lint`, `npm test`, dan `npm run build` semuanya lulus.

### Milestone 2 — Layout, Navigasi & Hero 3D Interaktif
- Implementasi Navbar (desktop + mobile), Footer, dan Hero Section.
- Implementasi scene 3D (`src/scenes/HeroCanvas.tsx`) yang lazy-loaded, dibungkus `ErrorBoundary`, dan punya `<HeroFallback2D />` saat WebGL tidak tersedia / `prefers-reduced-motion` aktif.
- **DoD:** Hero tampil responsif di mobile & desktop, tidak error jika WebGL dimatikan, dan animasi menghormati `prefers-reduced-motion`.

### Milestone 3 — Galeri Karya & Halaman Detail Studi Kasus
- Implementasi section Selected Works dengan filter kategori dan interaksi kartu.
- Implementasi route `/projects/:slug` dengan transisi halaman halus, konten studi kasus lengkap, navigasi proyek berikutnya, dan halaman 404 jika slug tidak ditemukan.
- **DoD:** Filter bekerja, klik kartu membuka studi kasus yang tepat, tombol kembali mengembalikan user ke galeri, ada unit test untuk filter & routing.

### Milestone 4 — Section About, Skills & Form Kontak
- Implementasi section About, Experience timeline, dan Skills yang terkelompok rapi.
- Implementasi Form Kontak terintegrasi Formspree dengan validasi, honeypot, dan semua state (`submitting`, `success`, `error`).
- **DoD:** Validasi menolak input kosong/email tidak valid, submission ke Formspree ditangani dengan benar (ditest dengan mock fetch), dan tersedia tombol salin email.

### Milestone 5 — Polish, Aksesibilitas & Verifikasi Akhir
- Audit aksesibilitas keyboard (`Tab`, `Focus`, `aria-label`), kontras warna, dan responsivitas di 375px / 768px / 1440px.
- Audit bundle size (pastikan Three.js terpisah sebagai lazy chunk) dan verifikasi final semua command di `AGENTS.md`.
