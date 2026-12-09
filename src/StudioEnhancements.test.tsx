import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';
import { BlueprintCurtainIntro } from './components/layout/BlueprintCurtainIntro';
import { CaseStudyPlayground } from './components/sections/CaseStudyPlayground';

describe('Studio Enhancements (Translate Mode EN/ID, Ctrl+K, CV Modal, Live Playground, Curtain Intro)', () => {
  afterEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('toggles Translate Mode between Indonesian (ID) and English (EN) from the Navbar pill', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const idBtn = screen.getByRole('button', {
      name: /Ganti bahasa ke Indonesia/i,
    });
    const enBtn = screen.getByRole('button', {
      name: /Switch language to English/i,
    });

    expect(idBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('heading', { level: 2, name: /Proyek Terbaru/i }),
    ).toBeInTheDocument();

    fireEvent.click(enBtn);
    expect(enBtn).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem('mmr_locale_v1')).toBe('en');
    expect(
      screen.getByRole('heading', { level: 2, name: /My Latest Projects/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Core Tech Skills/i }),
    ).toBeInTheDocument();

    fireEvent.click(idBtn);
    expect(idBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('heading', { level: 2, name: /Proyek Terbaru/i }),
    ).toBeInTheDocument();
  });

  it('opens Command Palette via Ctrl+K, filters projects, and navigates to selected case study', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('scroll-progress-bar')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

    const dialog = await screen.findByRole('dialog', {
      name: /Command Palette Navigasi Cepat/i,
    });
    expect(dialog).toBeInTheDocument();

    const searchInput = screen.getByRole('textbox', {
      name: /Cari perintah atau proyek/i,
    });
    fireEvent.change(searchInput, { target: { value: 'PPDB' } });

    const ppdbCommandBtn = screen.getByRole('button', {
      name: /02 — Portal PPDB Online & Rekomendasi Jurusan/i,
    });
    fireEvent.click(ppdbCommandBtn);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Portal PPDB Online & Rekomendasi Jurusan',
        }),
      ).toBeInTheDocument();
    });
  });

  it('opens ATS-ready CV / Resume Modal from Hero button, triggers print, and closes on Escape', async () => {
    const printSpy = vi
      .spyOn(window, 'print')
      .mockImplementation(() => undefined);

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /^Lihat CV$/i }));

    const resumeDialog = await screen.findByRole('dialog', {
      name: /Curriculum Vitae — Muhammad Mariffatur Rizky/i,
    });
    expect(resumeDialog).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Cetak \/ Simpan PDF/i }),
    );
    expect(printSpy).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', {
          name: /Curriculum Vitae — Muhammad Mariffatur Rizky/i,
        }),
      ).not.toBeInTheDocument();
    });
  });

  it('simulates WebGIS Bengkel spatial filtering, PPDB Matching Jurusan, and Web Sekolah CMS in CaseStudyPlayground', () => {
    const { rerender } = render(
      <CaseStudyPlayground slug="webgis-bengkel" />,
    );

    expect(screen.getByTestId('webgis-count-badge')).toHaveTextContent(
      '4 TITIK AKTIF',
    );
    fireEvent.click(screen.getByRole('button', { name: /^Bumiayu$/i }));
    expect(screen.getByTestId('webgis-count-badge')).toHaveTextContent(
      '2 TITIK AKTIF',
    );

    rerender(<CaseStudyPlayground slug="ppdb-online" />);
    expect(screen.getByTestId('ppdb-recommended-major')).toHaveTextContent(
      /RPL — Rekayasa Perangkat Lunak/i,
    );
    fireEvent.change(
      screen.getByLabelText(/Minat Jaringan & Infrastruktur/i),
      { target: { value: '96' } },
    );
    expect(screen.getByTestId('ppdb-recommended-major')).toHaveTextContent(
      /TKJ — Teknik Komputer & Jaringan/i,
    );

    rerender(<CaseStudyPlayground slug="web-sekolah" />);
    const input = screen.getByLabelText(/Judul pengumuman sekolah baru/i);
    fireEvent.change(input, {
      target: { value: 'Pengumuman Libur Semester Genap' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Tambah Konten/i }));
    expect(
      screen.getByText('Pengumuman Libur Semester Genap'),
    ).toBeInTheDocument();
  });

  it('records sessionStorage flag on BlueprintCurtainIntro and allows instant skip', () => {
    window.sessionStorage.clear();
    render(<BlueprintCurtainIntro forceShow />);

    expect(
      screen.getByTestId('blueprint-curtain-intro'),
    ).toBeInTheDocument();
    expect(
      window.sessionStorage.getItem('mmr_curtain_intro_seen_v1'),
    ).toBe('1');

    fireEvent.click(screen.getByRole('button', { name: /Lewati/i }));
    expect(
      screen.queryByTestId('blueprint-curtain-intro'),
    ).not.toBeInTheDocument();
  });
});
