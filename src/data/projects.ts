import type { Project, ProjectCategory } from '../types/portfolio';

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'Full Stack Web',
  'Web App / Security',
  'Web App',
  'Backend / Web',
] as const;

export const projects: Project[] = [
  {
    slug: 'sistem-manajemen-inventaris',
    index: '01',
    title: 'Sistem Manajemen Inventaris & Transaksi',
    category: 'Full Stack Web',
    year: '2026',
    role: 'Full Stack Developer',
    summary:
      'Aplikasi web manajemen stok dan pencatatan transaksi berbasis REST API dengan antarmuka SPA yang responsif.',
    challenge:
      'Memisahkan lapisan frontend dan backend agar pertukaran data berjalan cepat tanpa memuat ulang halaman.',
    solution:
      'Membangun REST API terstruktur menggunakan Laravel dan antarmuka modular dengan React serta Tailwind CSS.',
    impact: [
      'Mempercepat alur pencatatan data stok dan transaksi harian tanpa reload halaman penuh.',
      'Memudahkan pengelolaan fitur secara terpisah antara client SPA dan server REST API.',
    ],
    tags: ['React', 'Tailwind CSS', 'Laravel', 'MySQL'],
    coverImage: '/projects/sistem-manajemen-inventaris.svg',
    gallery: ['/projects/sistem-manajemen-inventaris.svg'],
    repoUrl: 'https://github.com/mariffaturrizky1-wq',
    featured: true,
  },
  {
    slug: 'rc5-rc6-encryption-app',
    index: '02',
    title: 'Aplikasi Web Enkripsi & Dekripsi RC5/RC6',
    category: 'Web App / Security',
    year: '2026',
    role: 'Frontend Developer',
    summary:
      'Aplikasi web interaktif untuk enkripsi dan dekripsi data menggunakan algoritma kriptografi RC5 dan RC6 lengkap dengan menu unggah berkas administratif.',
    challenge:
      'Menyajikan proses enkripsi blok kriptografi yang kompleks ke dalam antarmuka web yang intuitif dan mudah diuji.',
    solution:
      'Memisahkan logika algoritma rc5.js dan rc6.js dengan antarmuka bersih berbasis HTML, CSS, dan JavaScript serta fitur upload data.',
    impact: [
      'Memudahkan simulasi langsung proses enkripsi-dekripsi teks di browser.',
      'Mendukung pengujian serta verifikasi dokumen administratif melalui fitur unggah berkas.',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Cryptography'],
    coverImage: '/projects/rc5-rc6-encryption-app.svg',
    gallery: ['/projects/rc5-rc6-encryption-app.svg'],
    repoUrl: 'https://github.com/mariffaturrizky1-wq',
    featured: true,
  },
  {
    slug: 'sistem-informasi-ci4',
    index: '03',
    title: 'Sistem Informasi Administrasi Berbasis MVC',
    category: 'Web App',
    year: '2025',
    role: 'Full Stack Developer',
    summary:
      'Aplikasi web pengelolaan data dan pelaporan terstruktur dengan pembagian hak akses pengguna menggunakan CodeIgniter 4.',
    challenge:
      'Pengelolaan data manual yang rentan duplikasi serta kode prosedural yang sulit dirawat saat fitur bertambah.',
    solution:
      'Menerapkan pola MVC CodeIgniter 4, validasi form sisi server, migrasi database MySQL, dan autentikasi berbasis peran.',
    impact: [
      'Membuat struktur kode lebih rapi, modular, dan aman dari input tidak valid.',
      'Mempercepat proses rekapitulasi data dan pelaporan berdasarkan peran pengguna.',
    ],
    tags: ['CodeIgniter 4', 'PHP', 'MySQL', 'CSS'],
    coverImage: '/projects/sistem-informasi-ci4.svg',
    gallery: ['/projects/sistem-informasi-ci4.svg'],
    repoUrl: 'https://github.com/mariffaturrizky1-wq',
    featured: false,
  },
  {
    slug: 'manajemen-data-php-native',
    index: '04',
    title: 'Aplikasi Manajemen Data & Autentikasi PHP Native',
    category: 'Backend / Web',
    year: '2025',
    role: 'Web Developer',
    summary:
      'Sistem CRUD dan autentikasi pengguna yang dibangun dari nol tanpa framework untuk memperkuat pemahaman alur kerja web backend.',
    challenge:
      'Memahami mekanisme koneksi database, pengelolaan session, dan keamanan input dasar secara langsung tanpa bantuan framework.',
    solution:
      'Menggunakan PHP Native dengan prepared statements untuk mencegah SQL injection, hashing password, dan interaksi antarmuka JavaScript dasar.',
    impact: [
      'Membangun sistem autentikasi dan CRUD yang aman menggunakan prepared statements serta password hashing.',
      'Menjadi fondasi teknis yang kuat sebelum beralih ke framework CodeIgniter 4 dan Laravel.',
    ],
    tags: ['PHP Native', 'MySQL', 'JavaScript', 'HTML/CSS'],
    coverImage: '/projects/manajemen-data-php-native.svg',
    gallery: ['/projects/manajemen-data-php-native.svg'],
    repoUrl: 'https://github.com/mariffaturrizky1-wq',
    featured: false,
  },
];
