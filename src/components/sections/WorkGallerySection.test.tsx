import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { WorkGallerySection } from './WorkGallerySection';

describe('WorkGallerySection category filtering', () => {
  it('displays all 4 projects by default and filters accurately by category', async () => {
    render(
      <MemoryRouter>
        <WorkGallerySection />
      </MemoryRouter>,
    );

    const allFilterBtn = screen.getByRole('button', { name: /Semua/i });
    expect(allFilterBtn).toHaveAttribute('aria-pressed', 'true');

    expect(
      screen.getByText('Sistem Manajemen Inventaris & Transaksi'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Aplikasi Web Enkripsi & Dekripsi RC5/RC6'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Sistem Informasi Administrasi Berbasis MVC'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Aplikasi Manajemen Data & Autentikasi PHP Native'),
    ).toBeInTheDocument();

    const securityFilterBtn = screen.getByRole('button', {
      name: /Web App \/ Security/i,
    });
    fireEvent.click(securityFilterBtn);

    expect(securityFilterBtn).toHaveAttribute('aria-pressed', 'true');
    expect(allFilterBtn).toHaveAttribute('aria-pressed', 'false');

    await waitFor(() => {
      expect(
        screen.getByText('Aplikasi Web Enkripsi & Dekripsi RC5/RC6'),
      ).toBeInTheDocument();
      expect(
        screen.queryByText('Sistem Manajemen Inventaris & Transaksi'),
      ).not.toBeInTheDocument();
    });

    fireEvent.click(allFilterBtn);

    await waitFor(() => {
      expect(
        screen.getByText('Sistem Manajemen Inventaris & Transaksi'),
      ).toBeInTheDocument();
    });
  });
});
