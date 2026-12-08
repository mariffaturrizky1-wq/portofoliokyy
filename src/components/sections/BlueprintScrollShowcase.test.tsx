import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SocialDock } from '../layout/SocialDock';
import { BlueprintScrollShowcase } from './BlueprintScrollShowcase';

describe('BlueprintScrollShowcase & SocialDock reference UI features', () => {
  it('renders scroll-expanding blueprint stage, telemetry gauge, and 3-column craft bento', () => {
    render(<BlueprintScrollShowcase />);

    expect(screen.getByText(/Rancang logikanya,/i)).toBeInTheDocument();
    expect(screen.getByText(/wujudkan produknya\./i)).toBeInTheDocument();
    expect(screen.getByText('98')).toBeInTheDocument();
    expect(screen.getByText('MMRDEV')).toBeInTheDocument();
    expect(screen.getByText('Antarmuka Responsif')).toBeInTheDocument();
    expect(screen.getByText('Kode Terstruktur')).toBeInTheDocument();
    expect(screen.getByText('Siap Berkolaborasi')).toBeInTheDocument();
  });

  it('renders expand-on-hover left social pill dock with social links and email', () => {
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
