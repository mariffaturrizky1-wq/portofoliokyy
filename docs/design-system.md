# Design System & Arah Visual (Anti-AI Slop)

Dokumen ini mengunci identitas visual portofolio agar hasilnya berkarakter **editorial, modern, tajam, dan tidak terlihat seperti template AI generik**.

---

## 1. Filosofi Visual: "Obsidian Editorial Craft"
- **Tema Tunggal (Locked Dark Editorial):** Tidak ada toggle dark/light mode (sesuai Non-Goals PRD).
- **Karakter:** Permukaan gelap hangat (obsidian/charcoal, bukan hitam `#000000` mati), tipografi kontras tinggi berwarna kertas hangat (*bone/alabaster*), garis pemisah tipis (`1px`) ala layout majalah cetak, dan **satu warna aksen tajam** (*Electric Vermilion*) yang digunakan secara hemat untuk fokus interaksi.

## 2. Token Warna (`src/styles/index.css`)
| Token | Hex | Kegunaan |
|---|---|---|
| `--color-bg` | `#0C0C0E` | Latar utama halaman |
| `--color-surface` | `#141418` | Kartu proyek, panel, input |
| `--color-surface-elevated` | `#1C1C22` | Hover surface / badge |
| `--color-border` | `#26262E` | Garis pemisah tipis (`1px`) |
| `--color-ink` | `#F4F1EA` | Teks utama (warm off-white) |
| `--color-muted` | `#9A98A0` | Subteks, metadata, deskripsi sekunder |
| `--color-accent` | `#FF4D2D` | CTA utama, indikator aktif, sorotan aksen |
| `--color-accent-soft` | `rgba(255, 77, 45, 0.14)` | Highlight halus / badge status |
| `--color-success` | `#34D399` | Status tersedia / form terkirim |
| `--color-error` | `#FB7185` | Validasi & error form |

> **Catatan:** Warna aksen boleh diganti oleh user (mis. ke Electric Lime `#C8FF3E` atau Cobalt `#3B82F6`), tetapi tetap **hanya 1 warna aksen utama** — dilarang memakai gradient pelangi atau ungu-biru neon.

## 3. Tipografi
Muat via Google Fonts di `index.html` (dengan `display=swap`):
- **Display / Heading:** `Syne` (weight 600, 700, 800) — karakter geometris-editorial yang berani.
- **Body / UI:** `Plus Jakarta Sans` (weight 400, 500, 600) — bersih, modern, sangat nyaman dibaca.
- **Mono / Metadata:** `JetBrains Mono` (weight 400, 500) — untuk nomor urut proyek (`01 / 04`), tahun, tag teknologi, dan label kecil uppercase.

**Skala Tipografi:**
- Hero Display: `clamp(2.75rem, 7vw, 6.25rem)`, `leading-[0.95]`, `tracking-[-0.03em]`.
- Section Title: `clamp(2rem, 4vw, 3.5rem)`, `leading-[1.05]`, `tracking-[-0.02em]`.
- Body: `1rem` – `1.125rem`, `leading-relaxed`, lebar baris optimal (`max-w-[62ch]`).

## 4. Konsep Hero 3D Interaktif
- **Objek 3D:** *Sculpted Kinetic Torus/Icosahedron* prosedural (mesh gelap metalik-matte dengan rim light *Electric Vermilion* dan wireframe geometris halus di sekelilingnya — atau shader distorsi organik halus).
- **Interaksi:**
  - Mengikuti posisi pointer dengan interpolasi halus (`lerp` lambat agar terasa berbobot, bukan gugup).
  - Sedikit bereaksi terhadap progress scroll (rotasi & skala halus).
- **Fallback 2D (`HeroFallback2D.tsx`):** Komposisi geometris SVG + subtle radial glow statis yang menyatu dengan warna tema, tampil otomatis jika WebGL tidak didukung, perangkat low-end, atau `prefers-reduced-motion` aktif.

## 5. Aturan Motion
- **Hero Entrance:** Staggered masked text reveal (baris per baris dari bawah clip-path) dalam durasi total `< 0.9s`.
- **Galeri Karya:**
  - Layout filter menggunakan Framer Motion `layout` animation yang halus.
  - Kartu proyek memakai efek **subtle 3D tilt** (`max ±6deg`) + zoom gambar halus (`scale: 1.03`) saat hover.
- **Transisi Halaman:** Cross-fade + slight vertical shift (`y: 16 -> 0`) saat berpindah ke `/projects/:slug`.
- **Aksesibilitas:** Semua animasi otomatis disederhanakan jika `prefers-reduced-motion: reduce`.

## 6. Checklist Anti-AI Slop (Wajib Dihindari)
- ❌ **JANGAN** pakai gradient ungu-cyan-pink generik (`from-purple-500 to-cyan-500`).
- ❌ **JANGAN** pakai teks klise ("Passionate developer crafting seamless digital experiences"). Tulis copy yang ringkas, konkret, dan manusiawi.
- ❌ **JANGAN** penuhi layar dengan floating blobs buram yang tidak punya fungsi atau glassmorphism berlebihan di setiap kotak.
- ❌ **JANGAN** buat grid 3 kolom simetris yang membosankan untuk semua section — variasikan ritme layout (mis. editorial split 12-kolom, featured card besar + 2 kartu pendamping, daftar pengalaman bergaya tabel minimalis dengan garis `1px`).
- ❌ **JANGAN** pakai emoji sembarangan sebagai pengganti ikon UI; gunakan `lucide-react` secara konsisten.
