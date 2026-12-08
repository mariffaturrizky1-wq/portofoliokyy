# Arsitektur & Tech Stack Terkunci — Web Portofolio Interaktif 3D

## 1. Pola Arsitektur
- **Pola:** Static Single Page Application (**Client-Side Frontend Only**).
- **Data Layer:** Konten statis bertipe ketat di `src/data/*.ts` (tanpa backend custom, tanpa database, tanpa CMS).
- **Integrasi Eksternal:** Hanya pengiriman formulir kontak via HTTP `POST` ke **Formspree** (`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`).

## 2. Tech Stack Terkunci
Jangan mengganti stack di bawah ini tanpa persetujuan eksplisit dari user:

| Layer | Pilihan Terkunci | Alasan |
|---|---|---|
| **Build Tool** | **Vite** (latest) | Fast HMR, code-splitting mudah untuk chunk 3D |
| **Framework** | **React 19** + **TypeScript** (`strict: true`) | Komponen modular & type-safety penuh |
| **Styling** | **Tailwind CSS v4** (`@tailwindcss/vite`) + `clsx` + `tailwind-merge` | Utility-first dengan CSS custom properties untuk design tokens |
| **3D Graphics** | `three`, `@react-three/fiber`, `@react-three/drei` | Deklaratif di React, mudah lazy-load & dioptimasi |
| **Motion** | **Framer Motion** (`framer-motion`) | Satu library konsisten untuk scroll reveal, layout animation, transisi halaman, & `useReducedMotion` |
| **Routing** | **React Router** (`react-router-dom`) | Navigasi bersih antara `/` (Beranda) dan `/projects/:slug` (Studi Kasus) |
| **Icons** | **Lucide React** (`lucide-react`) | Ringan, konsisten, tree-shakeable |
| **Testing** | **Vitest** + **@testing-library/react** + `jsdom` | Cepat dan terintegrasi langsung dengan Vite |
| **Linting** | **ESLint** (flat config + React/TS rules) | Menjaga konsistensi kode |

## 3. Struktur Folder Standar
```text
src/
├── components/
│   ├── layout/          # Navbar, MobileMenu, Footer, PageTransition
│   ├── sections/        # HeroSection, WorkGallerySection, AboutSkillsSection, ContactSection
│   └── ui/              # Button, Tag, SectionHeading, TiltCard, CanvasErrorBoundary
├── scenes/
│   ├── HeroCanvas.tsx   # Lazy-loaded <Canvas> R3F
│   ├── KineticSculpture.tsx # Objek 3D utama + shader/material
│   └── HeroFallback2D.tsx   # Fallback visual 2D jika WebGL/low-end/reduced-motion
├── pages/
│   ├── HomePage.tsx
│   ├── CaseStudyPage.tsx
│   └── NotFoundPage.tsx
├── data/
│   ├── profile.ts       # Profil, bio, experience
│   ├── projects.ts      # Daftar karya & detail studi kasus
│   ├── skills.ts        # Kelompok keahlian
│   └── contact.ts       # Email & link sosial media
├── hooks/
│   ├── useWebGLSupport.ts
│   └── useClipboard.ts
├── types/
│   └── portfolio.ts
├── styles/
│   └── index.css        # @import "tailwindcss" + @theme tokens
├── App.tsx
└── main.tsx
```

## 4. Keputusan Teknis Penting
1. **Code Splitting 3D:** `HeroCanvas` wajib dimuat dengan `React.lazy(() => import('../scenes/HeroCanvas'))` agar bundle `three` tidak memblokir First Contentful Paint (FCP).
2. **Routing & Deployment Statis:** Siapkan fallback SPA (`public/_redirects` atau konfigurasi hosting) agar akses langsung ke `/projects/:slug` tidak 404 saat di-deploy ke Vercel/Netlify/Cloudflare Pages.
3. **Environment Variable:** Simpan ID Formspree di `.env` (`VITE_FORMSPREE_ID`). Jika env kosong saat development/preview, form tetap bisa diuji validasinya dan menampilkan pesan informatif + opsi `mailto:`.
4. **Pengujian:** Minimal mencakup unit test untuk:
   - Filter galeri karya berdasarkan kategori.
   - Navigasi & render halaman detail studi kasus + fallback 404.
   - Validasi & pengiriman (mocked) form kontak.
   - Fallback Hero saat WebGL tidak didukung.
