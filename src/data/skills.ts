import type { SkillGroup } from '../types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'React' },
      { name: 'Tailwind CSS' },
      { name: 'JavaScript (ES6+)' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Responsive Web Design' },
    ],
  },
  {
    category: 'Backend Development',
    items: [
      { name: 'Laravel' },
      { name: 'CodeIgniter 4 (CI 4)' },
      { name: 'PHP Native' },
      { name: 'REST API' },
      { name: 'Autentikasi & Manajemen Sesi' },
    ],
  },
  {
    category: 'Database & Fundamentals',
    items: [
      { name: 'MySQL' },
      { name: 'Perancangan Database (ERD)' },
      { name: 'C++' },
      { name: 'Algoritma & Logika Pemrograman' },
    ],
  },
  {
    category: 'Tooling & Workflow',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vite' },
      { name: 'Composer' },
      { name: 'VS Code' },
      { name: 'Postman' },
    ],
  },
];
