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
      name: /Lihat studi kasus Sistem Manajemen Inventaris & Transaksi/i,
    });
    fireEvent.click(firstProjectLink);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Sistem Manajemen Inventaris & Transaksi',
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
          name: 'Aplikasi Web Enkripsi & Dekripsi RC5/RC6',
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
          name: /Studi Kasus & Arsitektur Web/i,
        }),
      ).toBeInTheDocument();
    });
  });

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
