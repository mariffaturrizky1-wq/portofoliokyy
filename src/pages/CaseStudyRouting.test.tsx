import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

describe('Case study detail routing & 404 fallback', () => {
  it('opens the matching case study from gallery, navigates to next project, and returns to gallery', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const firstProjectLink = screen.getByRole('link', {
      name: /Lihat studi kasus WebGIS Pemetaan Bengkel Wilayah Bumiayu/i,
    });
    fireEvent.click(firstProjectLink);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'WebGIS Pemetaan Bengkel Wilayah Bumiayu',
        }),
      ).toBeInTheDocument();
    });

    expect(screen.getByText('Tantangan Masalah')).toBeInTheDocument();
    expect(screen.getByText('Pendekatan & Solusi')).toBeInTheDocument();
    expect(screen.getByText('Hasil & Dampak')).toBeInTheDocument();

    const nextProjectLink = screen.getByRole('link', {
      name: /Proyek Berikutnya \(02\)/i,
    });
    fireEvent.click(nextProjectLink);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Portal PPDB Online & Rekomendasi Jurusan',
        }),
      ).toBeInTheDocument();
    });

    const backLinks = screen.getAllByRole('link', {
      name: /Kembali ke Galeri/i,
    });
    fireEvent.click(backLinks[0]);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 2,
          name: /Proyek Terbaru/i,
        }),
      ).toBeInTheDocument();
    });
  }, 15000);

  it('renders 404 NotFoundPage when visiting an unknown project slug', () => {
    render(
      <MemoryRouter initialEntries={['/projects/slug-tidak-ditemukan']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/404 \/\/ HALAMAN TIDAK DITEMUKAN/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Kembali ke Beranda/i }),
    ).toHaveAttribute('href', '/');
  });

  it('renders 404 NotFoundPage for unknown top-level routes', () => {
    render(
      <MemoryRouter initialEntries={['/halaman-acak']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/404 \/\/ HALAMAN TIDAK DITEMUKAN/i),
    ).toBeInTheDocument();
  });
});
