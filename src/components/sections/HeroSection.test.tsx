import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { HeroFallback2D } from '../../scenes/HeroFallback2D';
import { CanvasErrorBoundary } from '../ui/CanvasErrorBoundary';
import { HeroSection } from './HeroSection';

function CrashingCanvas(): never {
  throw new Error('Simulated WebGL context failure');
}

describe('HeroSection & Interactive 3D Lanyard Photo Card', () => {
  it('renders headline, CTAs, and draggable 3D lanyard photo card', () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Muhammad Mariffatur Rizky/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Lihat Karya/i }),
    ).toHaveAttribute('href', '/#work');
    expect(
      screen.getByRole('link', { name: /Hubungi Saya/i }),
    ).toHaveAttribute('href', '/#contact');

    const card3d = screen.getByTestId('hero-profile-card-3d');
    expect(card3d).toBeInTheDocument();

    const portraitImg = screen.getByRole('img', {
      name: 'Muhammad Mariffatur Rizky',
    });
    expect(portraitImg).toHaveAttribute('src', '/images/profile-rizky.jpg');

    expect(screen.getByText(/TARIK \/ GESER KARTU 3D/i)).toBeInTheDocument();

    // Simulate grab, drag, and release pendulum interaction
    fireEvent.pointerDown(card3d, { clientX: 180, clientY: 200 });
    expect(screen.getByText(/LEPAS UNTUK MENGAYUN/i)).toBeInTheDocument();

    fireEvent.pointerMove(card3d, { clientX: 240, clientY: 245 });
    fireEvent.pointerUp(card3d);
    expect(screen.getByText(/TARIK \/ GESER KARTU 3D/i)).toBeInTheDocument();
  });

  it('catches runtime errors via CanvasErrorBoundary and renders fallback safely', () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);

    render(
      <CanvasErrorBoundary fallback={<HeroFallback2D />}>
        <CrashingCanvas />
      </CanvasErrorBoundary>,
    );

    expect(screen.getByTestId('hero-fallback-2d')).toBeInTheDocument();
    consoleErrorSpy.mockRestore();
  });
});
