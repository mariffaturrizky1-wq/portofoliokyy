# SKILLS.md — Panduan Teknis Motion, 3D & Craftsmanship

Dokumen ini berisi standar implementasi teknis untuk **Framer Motion**, **React Three Fiber (R3F)**, dan **kualitas UI anti-AI slop**. Muat file ini saat mengerjakan animasi atau scene 3D.

---

## 1. Standar Framer Motion
- **Spring & Easing Konsisten**:
  - Gunakan easing editorial yang tajam namun halus: `cubic-bezier(0.22, 1, 0.36, 1)` untuk reveal/transisi halaman.
  - Gunakan spring ringan untuk interaksi mikro (tombol, tilt, hover): `{ type: "spring", stiffness: 260, damping: 24, mass: 0.8 }`.
- **GPU-Accelerated Properties Only**:
  - Hanya animasikan `transform` (`x`, `y`, `scale`, `rotate`) dan `opacity` / `clip-path`. Hindari animasi `width`, `height`, `top`, `left`, atau `box-shadow` langsung di scroll loop.
- **Viewport Reveal**:
  - Gunakan `viewport={{ once: true, amount: 0.2 }}` agar elemen tidak berkedip berulang saat user scroll naik-turun.
- **Reduced Motion (Wajib)**:
  - Bungkus root app dengan `<MotionConfig reducedMotion="user">` dan cek `useReducedMotion()` pada animasi kustom (parallax, marquee, tilt).
  - Saat `reducedMotion` aktif, ganti animasi geser/skala dengan fade sederhana atau langsung tampil statis.

## 2. Standar 3D React Three Fiber (R3F)
- **Lazy Loading & Error Boundary**:
  - Pisahkan komponen `<Canvas>` di `src/scenes/HeroCanvas.tsx` dan muat via `React.lazy()`.
  - Bungkus dengan `<CanvasErrorBoundary>` + `<Suspense fallback={<HeroFallback2D />}>`.
- **Degradasi Otomatis Perangkat Low-End / Mobile**:
  - Buat hook `useWebGLSupport()` untuk mengecek:
    1. Dukungan WebGL di browser (`canvas.getContext('webgl2') || canvas.getContext('webgl')`).
    2. Preferensi `prefers-reduced-motion: reduce`.
    3. Heuristik perangkat low-end (`navigator.hardwareConcurrency <= 2` atau layar sempit dengan `saveData`).
  - Jika tidak memenuhi syarat, render `<HeroFallback2D />` (komposisi visual SVG/CSS editorial yang tetap estetik, bukan kotak kosong).
- **Optimasi Performa WebGL**:
  - Batasi pixel ratio: `dpr={[1, 1.5]}`.
  - Gunakan `gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}`.
  - Hindari membuat objek `new THREE.Vector3()` atau `new THREE.Color()` di dalam `useFrame` (alokasikan di luar loop / `useMemo`).
  - Hentikan/kurangi rotasi saat tab tidak aktif atau canvas di luar viewport (`IntersectionObserver`).
  - Jangan pakai aset `.glb` raksasa (>2MB); prioritaskan procedural geometry / custom shader yang ringan dan tajam.

## 3. Standar UI Craftsmanship (Anti-AI Slop)
- **Kontras & Tipografi**:
  - Pastikan rasio kontras teks minimal WCAG AA (`>= 4.5:1` untuk body, `>= 3:1` untuk heading besar).
  - Gunakan `tabular-nums` untuk angka/tahun/nomor urut proyek (`01`, `02`, `2026`).
- **Micro-Interactions Bermakna**:
  - Setiap hover/click punya umpan balik jelas (pergeseran halus, indikator panah, underline reveal, atau 3D tilt ringan pada kartu karya).
  - Jangan buat cursor kustom yang lag atau menutupi interaksi native form/input.
- **Layout & Whitespace**:
  - Gunakan grid asimetris/editorial yang rapi dengan batas `max-w-7xl` dan ritme spasi vertikal konsisten (`py-24` / `py-32` di desktop).
