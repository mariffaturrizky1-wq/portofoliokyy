import type { Project, ProjectCategory } from '../types/portfolio';

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'WebGIS',
  'Sistem Informasi',
  'Web Sekolah',
] as const;

export const PROJECT_CATEGORY_LABELS_EN: Record<ProjectCategory, string> = {
  WebGIS: 'WebGIS',
  'Sistem Informasi': 'Information System',
  'Web Sekolah': 'School Portal',
};

export const projects: Project[] = [
  {
    slug: 'webgis-bengkel',
    index: '01',
    title: 'WebGIS Pemetaan Bengkel Wilayah Bumiayu',
    titleEn: 'Bumiayu Repair Shop WebGIS Directory',
    category: 'WebGIS',
    year: '2026',
    role: 'Web Developer',
    summary:
      'Peta interaktif untuk mencari bengkel motor dan mobil di sekitar Bumiayu, lengkap dengan alamat, jam buka, filter kecamatan, dan penunjuk rute.',
    summaryEn:
      'Interactive Leaflet map helping drivers find motorcycle and car repair shops around Bumiayu with addresses, opening hours, district filters, and route links.',
    challenge:
      'Warga atau pengendara yang melintas di sekitar Bumiayu sering kesulitan mencari lokasi bengkel terdekat yang sesuai kebutuhan (motor atau mobil/AC) beserta jam operasionalnya.',
    challengeEn:
      'Drivers around Bumiayu often struggled to quickly locate nearby motorcycle or car repair shops along with their exact addresses and operating hours.',
    solution:
      'Membuat website direktori peta menggunakan CodeIgniter 4, MySQL, dan peta Leaflet. Pengunjung bisa memfilter bengkel per kategori dan kecamatan, sedangkan admin punya halaman khusus untuk menambah atau memperbarui titik lokasi.',
    solutionEn:
      'Built a map directory using CodeIgniter 4, MySQL, and Leaflet where visitors filter workshops by vehicle type and subdistrict, backed by an admin panel to manage locations.',
    impact: [
      'Menampilkan titik koordinat bengkel motor & mobil di 5 kecamatan sekitar Bumiayu langsung di atas peta interaktif.',
      'Memudahkan pemilik atau pengelola memperbarui info alamat, foto bengkel, dan jam buka lewat dashboard admin.',
    ],
    impactEn: [
      'Maps motorcycle and car workshops across 5 subdistricts around Bumiayu on an interactive Leaflet interface.',
      'Lets administrators easily update shop photos, opening hours, and coordinates from a central dashboard.',
    ],
    tags: ['CodeIgniter 4', 'WebGIS', 'Leaflet', 'MySQL'],
    coverImage: '/projects/webgis-bengkel.webp',
    gallery: ['/projects/webgis-bengkel.webp'],
    liveUrl: 'https://gisbengkel.infinityfreeapp.com/',
    repoUrl: 'https://github.com/mariffaturrizky1-wq/gis_bengkel',
    githubRepo: 'mariffaturrizky1-wq/gis_bengkel',
    featured: true,
  },
  {
    slug: 'ppdb-online',
    index: '02',
    title: 'Portal PPDB Online & Rekomendasi Jurusan',
    titleEn: 'Online Student Admission & Major Matching Portal',
    category: 'Sistem Informasi',
    year: '2026',
    role: 'Web Developer',
    summary:
      'Website pendaftaran siswa baru jenjang SMA/MA wilayah Brebes untuk registrasi akun, unggah berkas, cek daya tampung sekolah, dan fitur rekomendasi jurusan.',
    summaryEn:
      'Online high-school admission portal for Brebes Regency featuring applicant registration, document uploads, school quota lookup, and major matching.',
    challenge:
      'Pendaftaran manual lewat berkas fisik menyita waktu panitia maupun orang tua siswa, belum lagi banyak calon siswa yang masih ragu memilih peminatan jurusan yang cocok.',
    challengeEn:
      'Paper-based student registration slowed down both school staff and parents, while many applicants were unsure which academic track suited them best.',
    solution:
      'Membangun portal PPDB berbasis CodeIgniter 4 dan MySQL yang memisahkan halaman peserta dan operator sekolah. Dilengkapi fitur pencocokan minat jurusan, alur perbaikan berkas jika ada dokumen kurang, serta papan pengumuman hasil seleksi.',
    solutionEn:
      'Created a CodeIgniter 4 and MySQL admission portal separating applicant and operator workflows, complete with major matching, document revision tracking, and online results.',
    impact: [
      'Merapikan alur pendaftaran mulai dari buat akun, unggah berkas, verifikasi operator, sampai pengumuman kelulusan di satu tempat.',
      'Membantu calon siswa melihat gambaran kecocokan jurusan lewat fitur Matching Jurusan.',
    ],
    impactEn: [
      'Streamlines account creation, document verification, and selection announcements in one web portal.',
      'Helps prospective students explore suitable study tracks through an interactive major-matching module.',
    ],
    tags: ['CodeIgniter 4', 'PHP', 'MySQL', 'JavaScript'],
    coverImage: '/projects/ppdb-online.webp',
    gallery: ['/projects/ppdb-online.webp'],
    liveUrl: 'https://moriartykyy.infinityfree.io/',
    repoUrl: 'https://github.com/mariffaturrizky1-wq/ppdb_inf25',
    githubRepo: 'mariffaturrizky1-wq/ppdb_inf25',
    featured: true,
  },
  {
    slug: 'web-sekolah',
    index: '03',
    title: 'Portal Sekolah & Absensi QR WhatsApp (SMAI T. Huda)',
    titleEn: 'School Portal & QR WhatsApp Attendance (SMAI T. Huda)',
    category: 'Web Sekolah',
    year: '2026',
    role: 'Web Developer',
    summary:
      'Website resmi SMA Islam Ta\'allumul Huda Bumiayu yang memuat profil sekolah, fasilitas, berita kegiatan, serta integrasi kartu absen QR yang mengirim notifikasi ke WhatsApp orang tua.',
    summaryEn:
      'Official web portal for SMA Islam Ta\'allumul Huda Bumiayu combining school profile, facilities, news, and QR attendance cards with instant WhatsApp parent notifications.',
    challenge:
      'Sekolah membutuhkan halaman informasi resmi yang tampil segar di HP siswa maupun wali murid, sekaligus terhubung dengan sistem presensi harian yang praktis.',
    challengeEn:
      'The school needed a modern mobile-friendly public website seamlessly connected to a fast daily student attendance workflow.',
    solution:
      'Mengerjakan antarmuka portal SMAI T. Huda (AbsenWA) yang responsif untuk menampilkan profil sekolah, fasilitas, berita, hingga akses masuk ke sistem presensi QR.',
    solutionEn:
      'Developed the responsive SMAI T. Huda (AbsenWA) web portal showcasing school facilities, news, and direct login access to the QR WhatsApp attendance system.',
    impact: [
      'Memudahkan wali murid dan calon siswa mengenal profil, fasilitas, dan agenda SMA Islam Ta\'allumul Huda Bumiayu dari HP.',
      'Menyediakan pintu akses terpadu menuju portal presensi QR sekolah yang langsung terhubung ke notifikasi WhatsApp.',
    ],
    impactEn: [
      'Gives parents and prospective students clear mobile access to school facilities, profile, and announcements.',
      'Provides a unified entry point into the school QR attendance portal with automated WhatsApp parent alerts.',
    ],
    tags: ['React', 'Tailwind CSS', 'Laravel', 'AbsenWA'],
    coverImage: '/projects/web-sekolah.webp',
    gallery: ['/projects/web-sekolah.webp'],
    liveUrl: 'https://smaith.vercel.app/',
    repoUrl: 'https://github.com/mariffaturrizky1-wq/SMAI',
    githubRepo: 'mariffaturrizky1-wq/SMAI',
    featured: true,
  },
];
