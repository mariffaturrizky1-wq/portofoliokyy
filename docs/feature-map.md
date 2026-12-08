# Alur Pengguna & Navigasi — Web Portofolio Interaktif 3D

## Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
  start(["Buka Beranda (/)"]) --> hero["Hero 3D Interaktif"]
  hero --> nav{"Pilih Tujuan"}

  nav -->|Jelajahi Karya| gallery["Galeri Karya (Filter Kategori)"]
  nav -->|Kenali Profil| about["Tentang, Pengalaman & Skills"]
  nav -->|Langsung Kontak| contact["Form Kontak (Formspree)"]

  gallery --> pick{"Pilih Proyek?"}
  pick -->|Ya| detail["Detail Studi Kasus (/projects/:slug)"]
  pick -->|Lanjut Scroll| about

  detail --> detailNav{"Aksi di Studi Kasus"}
  detailNav -->|Proyek Berikutnya| detail
  detailNav -->|Kembali ke Galeri| gallery
  detailNav -->|Hubungi Saya| contact

  about --> contact
  contact --> validate{"Input Valid?"}
  validate -->|Tidak| contact
  validate -->|Ya| sent(["Pesan Terkirim"])

  gallery --> done(["Selesai Browsing"])
```

## Ringkasan Route & Anchor
| Tujuan | Path / Anchor | Keterangan |
|---|---|---|
| **Beranda** | `/` | Hero 3D, Galeri Karya, About & Skills, Form Kontak |
| **Anchor Karya** | `/#work` | Scroll halus ke section Galeri Karya |
| **Anchor Tentang & Skill** | `/#about` | Scroll halus ke section Bio, Experience & Skills |
| **Anchor Kontak** | `/#contact` | Scroll halus ke section Form Kontak |
| **Detail Studi Kasus** | `/projects/:slug` | Halaman detail proyek + navigasi prev/next + kembali ke `/#work` |
| **Halaman Tidak Ditemukan** | `*` | Halaman 404 minimalis dengan tombol kembali ke Beranda |
