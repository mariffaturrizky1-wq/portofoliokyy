import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from './App';

describe('App layout & complete HomePage sections', () => {
  it('renders Navbar, Hero, Work Gallery, About & Skills, Contact, and Footer cleanly', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Muhammad Mariffatur Rizky/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: /Navigasi utama/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Studi Kasus & Arsitektur Web/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Fondasi Teknis & Perjalanan/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Mari Bangun Sesuatu yang Fungsional/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText('mariffaturrizky1@gmail.com').length,
    ).toBeGreaterThanOrEqual(2);
  });
});
