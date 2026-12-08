# AGENTS.md — Web Portofolio Interaktif 3D (React + Tailwind)

> Project: Web portofolio kreatif berbasis React, TypeScript, Tailwind CSS, Framer Motion, dan React Three Fiber (3D) dengan standar visual **anti-AI slop**, performa tinggi, dan aksesibel.

> Note: `CLAUDE.md` mengimpor file ini (`@AGENTS.md`) sebagai single source of truth.

## 1. Build, Test & Run Commands
- **Install**: `npm install` (gunakan `package-lock.json` yang konsisten).
- **Dev Server**: `npm run dev` (Vite dev server).
- **Typecheck**: `npx tsc --noEmit` (wajib 0 error sebelum selesai).
- **Lint**: `npm run lint` (ESLint wajib lolos tanpa error).
- **Test**: `npm test` (Vitest + React Testing Library — jalankan sebelum menganggap fitur selesai).
- **Production Build**: `npm run build` (pastikan bundle produksi lolos tanpa warning/error fatal).

## 2. Code Conventions & Frontend Architecture
- **Static SPA Only**: Project ini murni frontend statis (React + TypeScript + Vite). Jangan membuat backend custom, server Express, atau database.
- **Separation of Concerns**:
  - `src/data/` — Data statis terstruktur (profile, projects, skills, socials) dengan tipe TypeScript ketat di `src/types/`.
  - `src/components/` — Komponen UI reusable & presentational (`ui/`, `sections/`, `layout/`).
  - `src/scenes/` — Komponen 3D (`@react-three/fiber`, `@react-three/drei`) yang selalu di-lazy-load (`React.lazy` + `Suspense`) dan dibungkus `ErrorBoundary` + fallback WebGL.
  - `src/pages/` — Halaman tingkat route (`HomePage`, `CaseStudyPage`, `NotFoundPage`).
  - `src/hooks/` — Custom hooks (mis. `useDevicePerformance`, `useMediaQuery`).
- **Styling**: Gunakan Tailwind CSS v4 dengan design token dari `docs/design-system.md`. Hindari inline style kecuali untuk nilai dinamis (mis. koordinat pointer/motion).
- **Aksesibilitas & Motion**:
  - Hormati `prefers-reduced-motion` di semua animasi Framer Motion dan scene 3D.
  - Pastikan semua elemen interaktif bisa diakses via keyboard (`focus-visible` yang jelas, semantic HTML, atribut `aria-*`).
- **Validasi Form Kontak**: Validasi input di client-side (nama, email valid, pesan minimal karakter, honeypot anti-spam) sebelum mengirim ke endpoint pihak ketiga (Formspree) via `import.meta.env.VITE_FORMSPREE_ID`.

## 3. Aturan "Jangan Lakukan X" (Guardrails)
- **Jangan kerjakan fitur di luar scope**: Selalu cek bagian *Batasan Scope* dan *Non-Goals* di `docs/PRD.md` (tidak ada backend custom, blog, CMS, atau toggle dark/light mode).
- **Jangan ubah tech stack** yang sudah dikunci di `docs/architecture.md` tanpa persetujuan eksplisit user.
- **Jangan buat desain "AI Slop"**: Ikuti `docs/design-system.md` — dilarang memakai gradient ungu-biru generik, kartu glassmorphism berlebihan, teks marketing klise ("Elevating digital experiences..."), atau layout template SaaS standar.
- **Jangan hardcode secret atau ID layanan** di source code; gunakan `.env` (`VITE_*`) dan sediakan fallback UI yang ramah saat env belum diisi di mode dev.
- **Jangan blokir render halaman dengan 3D**: Scene 3D wajib lazy-loaded, membatasi DPR (`dpr={[1, 1.5]}`), dan otomatis turun ke fallback 2D/statis pada perangkat low-end atau tanpa dukungan WebGL.
- **Jangan lewati typecheck, lint, atau test** hanya agar build terlihat hijau.
- **Jangan baca semua dokumen sekaligus**: Muat dokumen di `docs/` dan `SKILLS.md` secara *on-demand* sesuai task aktif.

## 4. Project Knowledge Index (LOAD ON-DEMAND)
Baca dokumen spesifik hanya saat dibutuhkan untuk task yang sedang dikerjakan:
- **Product Requirements, Scope & Milestones**: Baca `docs/PRD.md` saat merencanakan fitur, mengecek acceptance criteria, atau memverifikasi scope vs non-goals.
- **Architecture & Locked Tech Stack**: Baca `docs/architecture.md` sebelum setup project, membuat folder, atau menambah dependency.
- **Design System & Anti-AI Slop Rules**: Baca `docs/design-system.md` sebelum menulis CSS, komponen UI, tipografi, warna, motion, atau scene 3D.
- **User Flow & Navigation**: Baca `docs/feature-map.md` saat membangun routing, navigasi, dan alur interaksi pengguna.
- **Portfolio Content Brief**: Baca `docs/content-brief.md` saat mengisi data profil, skill, proyek, dan studi kasus di `src/data/`.
- **Technical Skills (Motion & 3D)**: Baca `SKILLS.md` saat mengimplementasikan animasi Framer Motion, efek 3D R3F, dan optimasi performa WebGL.
