import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactSection } from './ContactSection';

describe('ContactSection validation, Formspree submission & fallbacks', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects empty fields, invalid email, and short message without calling fetch', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    render(<ContactSection formspreeId="test_form_id" />);

    const submitBtn = screen.getByRole('button', { name: /Kirim Pesan/i });
    fireEvent.click(submitBtn);

    expect(
      screen.getByText(/Nama wajib diisi \(minimal 2 karakter\)/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Alamat email wajib diisi/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Pesan wajib diisi \(minimal 10 karakter\)/i),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: 'Raka' },
    });
    fireEvent.change(screen.getByLabelText(/Alamat Email/i), {
      target: { value: 'email-tidak-valid' },
    });
    fireEvent.change(screen.getByLabelText(/Pesan \/ Kebutuhan Proyek/i), {
      target: { value: 'Singkat' },
    });

    fireEvent.click(submitBtn);

    expect(
      screen.getByText(/Format alamat email tidak valid/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Pesan wajib diisi \(minimal 10 karakter\)/i),
    ).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits valid payload to Formspree endpoint and displays success state', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );

    render(<ContactSection formspreeId="form_abc123" />);

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: 'Andi Wijaya' },
    });
    fireEvent.change(screen.getByLabelText(/Alamat Email/i), {
      target: { value: 'andi@perusahaan.co.id' },
    });
    fireEvent.change(screen.getByLabelText(/Pesan \/ Kebutuhan Proyek/i), {
      target: {
        value: 'Halo Rizky, kami tertarik berdiskusi mengenai proyek web React & Laravel.',
      },
    });

    fireEvent.click(screen.getByRole('button', { name: /Kirim Pesan/i }));

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(
        'https://formspree.io/f/form_abc123',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({
            name: 'Andi Wijaya',
            email: 'andi@perusahaan.co.id',
            message:
              'Halo Rizky, kami tertarik berdiskusi mengenai proyek web React & Laravel.',
          }),
        }),
      );
      expect(screen.getByText('Pesan Berhasil Terkirim')).toBeInTheDocument();
    });
  });

  it('handles server failure gracefully with error alert and mailto fallback link', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('Server Error', { status: 500 }),
    );

    render(<ContactSection formspreeId="form_abc123" />);

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: 'Siti Rahma' },
    });
    fireEvent.change(screen.getByLabelText(/Alamat Email/i), {
      target: { value: 'siti@studio.id' },
    });
    fireEvent.change(screen.getByLabelText(/Pesan \/ Kebutuhan Proyek/i), {
      target: {
        value: 'Ingin berdiskusi mengenai peluang magang full stack developer.',
      },
    });

    fireEvent.click(screen.getByRole('button', { name: /Kirim Pesan/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Gagal mengirim pesan ke server Formspree/i),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /Kirim draf pesan via mailto/i }),
      ).toHaveAttribute('href', expect.stringContaining('mailto:mariffaturrizky1@gmail.com'));
    });
  });

  it('silently blocks bot submission when honeypot field is filled', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    render(<ContactSection formspreeId="form_abc123" />);

    fireEvent.change(screen.getByLabelText(/Jangan isi kolom ini/i), {
      target: { value: 'http://spam-bot.example' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Kirim Pesan/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText('Pesan Berhasil Terkirim')).toBeInTheDocument();
  });

  it('shows friendly mailto fallback when VITE_FORMSPREE_ID is unconfigured and copies email', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    render(<ContactSection formspreeId="" />);

    fireEvent.click(screen.getByRole('button', { name: /Salin Email/i }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith('mariffaturrizky1@gmail.com');
      expect(screen.getByText('Email Tersalin')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: 'Dimas Pratama' },
    });
    fireEvent.change(screen.getByLabelText(/Alamat Email/i), {
      target: { value: 'dimas@domain.com' },
    });
    fireEvent.change(screen.getByLabelText(/Pesan \/ Kebutuhan Proyek/i), {
      target: { value: 'Halo, saya ingin menanyakan ketersediaan proyek freelance.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Kirim Pesan/i }));

    expect(
      screen.getByText(/Mode Pratinjau Tanpa Endpoint Formspree/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Buka Aplikasi Email dengan Draf Ini/i }),
    ).toHaveAttribute('href', expect.stringContaining('mailto:mariffaturrizky1@gmail.com'));
  });
});
