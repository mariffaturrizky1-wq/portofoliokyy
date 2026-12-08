import type { Profile } from '../types/portfolio';

export const profile: Profile = {
  name: 'Muhammad Mariffatur Rizky',
  monogram: 'MMR',
  role: 'Full Stack Web Developer',
  tagline:
    'Membangun aplikasi web yang terstruktur, responsif, dan fungsional dari frontend hingga backend.',
  availability: 'Tersedia untuk proyek freelance & magang',
  location: 'Bumiayu, Indonesia (UTC+7)',
  avatarUrl: '/images/profile-rizky.jpg',
  bio: [
    'Mahasiswa semester 5 yang berfokus pada pengembangan aplikasi web full-stack. Memulai perjalanan pemrograman dari logika dasar C++ dan JavaScript, lalu mendalami pengembangan backend menggunakan PHP Native dan CodeIgniter 4 sebelum beralih ke stack modern React, Tailwind CSS, dan Laravel.',
    'Terbiasa membangun sistem dari tahap perancangan alur dan basis data hingga implementasi antarmuka yang rapi, responsif, dan mudah digunakan.',
  ],
  experience: [
    {
      period: '2026 – Sekarang',
      role: 'Full Stack Web Developer (Semester 5)',
      company: 'Perkuliahan & Proyek Mandiri',
      highlight:
        'Mengembangkan aplikasi web modern dengan React, Tailwind CSS, dan Laravel',
    },
    {
      period: '2025 – 2026',
      role: 'Backend & Web Developer (Semester 2 – 4)',
      company: 'Perkuliahan & Proyek Studi Kasus',
      highlight:
        'Membangun sistem informasi, manajemen database, dan arsitektur MVC dengan PHP Native & CodeIgniter 4',
    },
    {
      period: '2024 – 2025',
      role: 'Dasar Pemrograman & Web (Semester 1)',
      company: 'Perkuliahan Semester Awal',
      highlight:
        'Mempelajari logika algoritma, struktur program dengan C++, serta interaktivitas web memakai JavaScript dasar',
    },
  ],
};
