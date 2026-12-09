import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { WorkGallerySection } from './WorkGallerySection';

describe('WorkGallerySection category filtering', () => {
  it('displays all 3 GitHub projects + GitHub archive card by default and filters accurately by category', async () => {
    render(
      <MemoryRouter>
        <WorkGallerySection />
      </MemoryRouter>,
    );

    const allFilterBtn = screen.getByRole('button', { name: /^Semua$/i });
    expect(allFilterBtn).toHaveAttribute('aria-pressed', 'true');

    expect(
      screen.getByRole('link', {
        name: /Buka website WebGIS Pemetaan Bengkel Wilayah Bumiayu/i,
      }),
    ).toHaveAttribute('href', 'https://gisbengkel.infinityfreeapp.com/');
    expect(
      screen.getByRole('link', {
        name: /Buka website Portal PPDB Online & Rekomendasi Jurusan/i,
      }),
    ).toHaveAttribute('href', 'https://moriartykyy.infinityfree.io/');
    expect(
      screen.getByRole('link', {
        name: /Buka website Portal Sekolah & Absensi QR WhatsApp \(SMAI T\. Huda\)/i,
      }),
    ).toHaveAttribute('href', 'https://smaith.vercel.app/');
    expect(
      screen.getByText('Arsip Repositori & Eksperimen Lainnya di GitHub'),
    ).toBeInTheDocument();

    const webGisFilterBtn = screen.getByRole('button', {
      name: /^WebGIS$/i,
    });
    fireEvent.click(webGisFilterBtn);

    expect(webGisFilterBtn).toHaveAttribute('aria-pressed', 'true');
    expect(allFilterBtn).toHaveAttribute('aria-pressed', 'false');

    await waitFor(() => {
      expect(
        screen.getByText('WebGIS Pemetaan Bengkel Wilayah Bumiayu'),
      ).toBeInTheDocument();
      expect(
        screen.queryByText('Portal PPDB Online & Rekomendasi Jurusan'),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText('Arsip Repositori & Eksperimen Lainnya di GitHub'),
      ).not.toBeInTheDocument();
    });

    fireEvent.click(allFilterBtn);

    await waitFor(() => {
      expect(
        screen.getByText('Portal PPDB Online & Rekomendasi Jurusan'),
      ).toBeInTheDocument();
    });
  });
});
