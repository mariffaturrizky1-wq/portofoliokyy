import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

describe('Navbar & Footer layout interactions', () => {
  it('toggles mobile navigation menu and closes on Escape key', async () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    );

    const toggleButton = screen.getByRole('button', {
      name: /Buka menu navigasi/i,
    });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleButton);
    expect(
      screen.getByRole('button', { name: /Tutup menu navigasi/i }),
    ).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('region', { name: /Menu navigasi mobile/i }),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Buka menu navigasi/i }),
      ).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('copies email to clipboard from Footer and shows accessible confirmation', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    render(<Footer />);

    const copyButton = screen.getByRole('button', {
      name: /Salin alamat email ke clipboard/i,
    });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith('mariffaturrizky1@gmail.com');
      expect(screen.getByText('Email Disalin')).toBeInTheDocument();
    });
  });
});
