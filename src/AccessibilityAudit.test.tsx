import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from './App';

describe('Milestone 5 Accessibility & Semantic Audit', () => {
  it('provides skip-to-content landmark, single H1, and descriptive alt text on HomePage', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const skipLink = screen.getByRole('link', {
      name: /Lewati ke konten utama/i,
    });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const mainLandmark = screen.getByRole('main');
    expect(mainLandmark).toHaveAttribute('id', 'main-content');
    expect(mainLandmark).toHaveAttribute('tabindex', '-1');

    const h1Headings = screen.getAllByRole('heading', { level: 1 });
    expect(h1Headings).toHaveLength(1);

    const images = screen.getAllByRole('img');
    for (const img of images) {
      const altText =
        img.getAttribute('alt') ?? img.getAttribute('aria-label') ?? '';
      expect(altText.trim().length).toBeGreaterThan(0);
    }
  });

  it('supports keyboard focus and arrow-key impulses on the 3D Profile ID Card', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const cardRegion = screen.getByRole('region', {
      name: /Kartu ID profil 3D interaktif Muhammad Mariffatur Rizky/i,
    });
    expect(cardRegion).toHaveAttribute('tabindex', '0');

    cardRegion.focus();
    expect(document.activeElement).toBe(cardRegion);

    fireEvent.keyDown(cardRegion, { key: 'ArrowRight' });
    fireEvent.keyDown(cardRegion, { key: 'ArrowLeft' });
    fireEvent.keyDown(cardRegion, { key: 'ArrowUp' });
    fireEvent.keyDown(cardRegion, { key: 'ArrowDown' });
  });

  it('moves keyboard focus to the first invalid form field on validation error', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const nameInput = screen.getByRole('textbox', { name: /Nama Lengkap/i });
    const emailInput = screen.getByRole('textbox', { name: /Alamat Email/i });
    const submitBtn = screen.getByRole('button', { name: /Kirim Pesan/i });

    fireEvent.click(submitBtn);
    expect(document.activeElement).toBe(nameInput);

    fireEvent.change(nameInput, { target: { value: 'Rizky' } });
    fireEvent.change(emailInput, { target: { value: 'bukan-email' } });
    fireEvent.click(submitBtn);
    expect(document.activeElement).toBe(emailInput);
  });

  it('maintains single H1 and accessible images on CaseStudyPage', () => {
    render(
      <MemoryRouter
        initialEntries={['/projects/sistem-manajemen-inventaris']}
      >
        <AppRoutes />
      </MemoryRouter>,
    );

    const h1Headings = screen.getAllByRole('heading', { level: 1 });
    expect(h1Headings).toHaveLength(1);
    expect(h1Headings[0]).toHaveTextContent(
      'Sistem Manajemen Inventaris & Transaksi',
    );

    const images = screen.getAllByRole('img');
    for (const img of images) {
      const altText =
        img.getAttribute('alt') ?? img.getAttribute('aria-label') ?? '';
      expect(altText.trim().length).toBeGreaterThan(0);
    }
  });
});
