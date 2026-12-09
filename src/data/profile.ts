import type { Profile } from '../types/portfolio';

export const profile: Profile = {
  name: 'Muhammad Mariffatur Rizky',
  monogram: 'MMR',
  role: 'Web Developer · Semester 5',
  tagline:
    'Mahasiswa Informatika semester 5 asal Bumiayu yang senang ngulik pembuatan website dari tampilan depan sampai database—mulai dari web sekolah, portal PPDB, sampai peta lokasi bengkel.',
  taglineEn:
    '5th-semester Informatics student from Bumiayu who enjoys building practical websites from front-end UI to database—from school portals and online admissions to local workshop maps.',
  availability: 'Terbuka untuk magang & proyek web',
  availabilityEn: 'Open for internships & web projects',
  location: 'Bumiayu, Brebes (UTC+7)',
  avatarUrl: '/images/profile-rizky.jpg',
  heroBackgroundUrl: '/images/backgrounds/beach-cliffs.webp',
  bio: [
    'Saya mahasiswa Informatika semester 5 yang fokus belajar pembuatan aplikasi web. Awalnya kenal koding dari logika dasar C++ dan JavaScript di semester awal, lalu mulai rutin mengerjakan proyek pakai PHP, CodeIgniter 4, dan database MySQL.',
    'Sekarang saya sedang aktif mendalami HTML, CSS, Tailwind CSS, Laravel, dan React. Setiap proyek selalu saya usahakan selesai sampai tayang online di hosting supaya bisa langsung dicoba orang lain, bukan cuma jalan di laptop sendiri.',
  ],
  bioEn: [
    'I am a 5th-semester Informatics student focused on practical web development. I started with C++ and basic JavaScript in my first year, then built several campus and local apps using PHP, CodeIgniter 4, and MySQL.',
    'Right now I am actively sharpening HTML, CSS, Tailwind CSS, Laravel, and React—making sure every project I build gets deployed online so real people can open and test it right away.',
  ],
  experience: [
    {
      period: '2026 – Sekarang',
      periodEn: '2026 – Present',
      role: 'Belajar React, Laravel & Tailwind (Semester 5)',
      roleEn: 'Learning React, Laravel & Tailwind (Semester 5)',
      company: 'Proyek Mandiri & Kampus',
      companyEn: 'Independent & Campus Projects',
      highlight:
        'Mengerjakan portal SMA Islam Ta\'allumul Huda Bumiayu (AbsenWA) dan merapikan tampilan web agar nyaman dibuka lewat HP maupun laptop.',
      highlightEn:
        'Built the SMA Islam Ta\'allumul Huda Bumiayu (AbsenWA) school portal while focusing on clean, mobile-friendly interfaces.',
    },
    {
      period: '2025 – 2026',
      periodEn: '2025 – 2026',
      role: 'Proyek Web PHP & CodeIgniter 4 (Semester 2 – 4)',
      roleEn: 'PHP & CodeIgniter 4 Web Projects (Semesters 2 – 4)',
      company: 'Tugas Kuliah & Studi Kasus Lokal',
      companyEn: 'Coursework & Local Case Studies',
      highlight:
        'Membuat WebGIS direktori bengkel wilayah Bumiayu dan portal seleksi PPDB online lengkap dengan pengelolaan data di MySQL.',
      highlightEn:
        'Developed the Bumiayu repair-shop WebGIS directory and an online high-school admission (PPDB) portal backed by MySQL.',
    },
    {
      period: '2024 – 2025',
      periodEn: '2024 – 2025',
      role: 'Dasar Pemrograman & Web (Semester 1)',
      roleEn: 'Programming & Web Basics (Semester 1)',
      company: 'Awal Kuliah Informatika',
      companyEn: 'First-Year Informatics',
      highlight:
        'Mempelajari dasar logika pemrograman memakai C++, menyusun halaman HTML & CSS pertama, dan latihan interaktivitas dasar dengan JavaScript.',
      highlightEn:
        'Learned core programming logic in C++, structured my first HTML & CSS pages, and practiced basic DOM interactivity with JavaScript.',
    },
  ],
};
