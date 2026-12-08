import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';
import { BlueprintCurtainIntro } from './components/layout/BlueprintCurtainIntro';
import { CaseStudyPlayground } from './components/sections/CaseStudyPlayground';
import { FullStackWorkflowSection } from './components/sections/FullStackWorkflowSection';

describe('Studio Enhancements (Ctrl+K, CV Modal, Workflow, Live Playground, Curtain Intro)', () => {
  afterEach(() => {
    window.sessionStorage.clear();
    vi.restoreAllMocks();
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
    fireEvent.change(searchInput, { target: { value: 'RC6' } });

    const rc6CommandBtn = screen.getByRole('button', {
      name: /02 — Aplikasi Web Enkripsi & Dekripsi RC5\/RC6/i,
    });
    fireEvent.click(rc6CommandBtn);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Aplikasi Web Enkripsi & Dekripsi RC5/RC6',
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

    fireEvent.click(screen.getByRole('button', { name: /Lihat CV/i }));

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

  it('switches Full-Stack Workflow stages interactively and updates terminal artifact preview', async () => {
    render(<FullStackWorkflowSection />);

    expect(
      screen.getByText('schema/inventory_erd.sql'),
    ).toBeInTheDocument();

    const backendTab = screen.getByRole('tab', {
      name: /Backend REST API & Arsitektur MVC/i,
    });
    fireEvent.click(backendTab);

    expect(backendTab).toHaveAttribute('aria-selected', 'true');
    await waitFor(() => {
      expect(
        screen.getByText('app/Http/Controllers/TransactionController.php'),
      ).toBeInTheDocument();
    });
  });

  it('encrypts and losslessly decrypts plaintext in the RC5/RC6 CaseStudyPlayground and mutates Inventory API state', () => {
    const { rerender } = render(
      <CaseStudyPlayground slug="rc5-rc6-encryption-app" />,
    );

    const plaintextInput = screen.getByLabelText(/Plaintext Input/i);
    fireEvent.change(plaintextInput, {
      target: { value: 'Uji Rahasia MMR 2026' },
    });

    const hexOutput = screen.getByTestId('cipher-hex-output');
    expect(hexOutput.textContent?.length).toBeGreaterThan(10);

    fireEvent.click(
      screen.getByRole('button', { name: /Uji Dekripsi Balik/i }),
    );
    expect(screen.getByText(/Uji Rahasia MMR 2026/i)).toBeInTheDocument();

    rerender(<CaseStudyPlayground slug="sistem-manajemen-inventaris" />);
    expect(screen.getByText('14')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', {
        name: /Tambah stok ThinkPad T14 Gen 4/i,
      }),
    );
    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText(/201 Created/i)).toBeInTheDocument();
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
