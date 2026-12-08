import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutSkillsSection } from './AboutSkillsSection';

describe('AboutSkillsSection', () => {
  it('renders bio, 3 experience timeline items, and 4 grouped skill categories', () => {
    render(<AboutSkillsSection />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Fondasi Teknis & Perjalanan/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Mahasiswa semester 5 yang berfokus pada pengembangan/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Full Stack Web Developer (Semester 5)'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Backend & Web Developer (Semester 2 – 4)'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Dasar Pemrograman & Web (Semester 1)'),
    ).toBeInTheDocument();

    expect(screen.getByText('Frontend Development')).toBeInTheDocument();
    expect(screen.getByText('Backend Development')).toBeInTheDocument();
    expect(screen.getByText('Database & Fundamentals')).toBeInTheDocument();
    expect(screen.getByText('Tooling & Workflow')).toBeInTheDocument();
    expect(screen.getByText('CodeIgniter 4 (CI 4)')).toBeInTheDocument();
  });
});
