import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutSkillsSection } from './AboutSkillsSection';

describe('AboutSkillsSection', () => {
  it('renders bio, 3 experience timeline items, and supporting ecosystem tools', () => {
    render(<AboutSkillsSection />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Tentang Saya & Perjalanan Kuliah/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Saya mahasiswa Informatika semester 5/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Belajar React, Laravel & Tailwind (Semester 5)'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Proyek Web PHP & CodeIgniter 4 (Semester 2 – 4)'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Dasar Pemrograman & Web (Semester 1)'),
    ).toBeInTheDocument();

    expect(screen.getByText('CodeIgniter 4')).toBeInTheDocument();
    expect(screen.getByText('MySQL Database')).toBeInTheDocument();
    expect(screen.getByText('Git & GitHub')).toBeInTheDocument();
  });
});
