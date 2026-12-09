import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../../App';
import { SocialDock } from '../layout/SocialDock';
import { ExecutiveValueSection } from './ExecutiveValueSection';
import { SkillsRingSection } from './SkillsRingSection';

describe('SkillsRingSection, ExecutiveValueSection & 3-Wallpaper Page Architecture', () => {
  it('renders the 6 realistic Semester 5 circular progress skill cards', () => {
    render(<SkillsRingSection />);

    expect(screen.getByText('HTML')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();

    expect(screen.getByText('CSS')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();

    expect(screen.getByText('Tailwind CSS')).toBeInTheDocument();
    expect(screen.getByText('PHP')).toBeInTheDocument();
    expect(screen.getAllByText('65%')).toHaveLength(2);

    expect(screen.getByText('Laravel')).toBeInTheDocument();
    expect(screen.getByText('58%')).toBeInTheDocument();

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('52%')).toBeInTheDocument();
  });

  it('renders ExecutiveValueSection pillars tailored for CEOs and recruiters', () => {
    render(<ExecutiveValueSection />);

    expect(
      screen.getByText('Proyeknya Selesai Sampai Online'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Berangkat dari Kebutuhan Nyata'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Enak Diajak Diskusi & Cepat Belajar'),
    ).toBeInTheDocument();
  });

  it('renders all 3 beach background wallpapers simultaneously across a single HomePage', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const allImgSrcs = Array.from(container.querySelectorAll('img')).map((el) =>
      el.getAttribute('src'),
    );

    expect(allImgSrcs).toContain('/images/backgrounds/beach-cliffs.webp');
    expect(allImgSrcs).toContain('/images/backgrounds/beach-sunset.webp');
    expect(allImgSrcs).toContain('/images/backgrounds/beach-aerial.webp');
  });

  it('renders expand-on-hover social pill dock with social links and email', () => {
    render(<SocialDock />);

    const dock = screen.getByRole('complementary', {
      name: /Tautan cepat sosial media/i,
    });
    expect(dock).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/mariffaturrizky1-wq',
    );
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:mariffaturrizky1@gmail.com',
    );
  });
});
