import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SLIDES } from './index';

describe('deck slides', () => {
  it('has 18 slides in the expected order', () => {
    expect(SLIDES).toHaveLength(18);
    render(SLIDES[17]);
    expect(screen.getByRole('heading', { name: /Let's build/ })).toBeInTheDocument();
  });

  it('every slide renders without crashing', () => {
    SLIDES.forEach((slide) => {
      const { unmount } = render(slide);
      unmount();
    });
  });

  it('cover slide shows the name and the forward deployed role', () => {
    render(SLIDES[0]);
    expect(screen.getByRole('heading', { name: /Stepan Nikulenko/ })).toBeInTheDocument();
    expect(
      screen.getByText(/Forward Deployed Engineer · AI, Mobile & Full-Stack/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Forward deployed engineer for AI, mobile & full-stack products, fifteen years hands-on — close to the customer, from the first conversation to production.'
      )
    ).toBeInTheDocument();
  });

  it('about slide says how he works today', () => {
    render(SLIDES[1]);
    expect(screen.getByText(/Fifteen years on, I work as a/)).toHaveTextContent(
      'Fifteen years on, I work as a forward deployed engineer: close to the customer, from understanding the problem to the product running in production.'
    );
  });

  it('focus slide covers AI, mobile and full-stack', () => {
    render(SLIDES[2]);
    ['AI & Agentic', 'Mobile', 'Full-Stack'].forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
    expect(
      screen.getByText(
        'Products taken to production, close to the customer — mobile apps, SaaS, e-commerce and fintech.'
      )
    ).toBeInTheDocument();
  });

  it('divider lists the twelve projects that have a slide', () => {
    render(SLIDES[3]);
    expect(screen.getByText('2010 — 2026 · Twelve projects')).toBeInTheDocument();
    expect(screen.getByText('Clanario')).toBeInTheDocument();
    expect(screen.getByText('Watchedly')).toBeInTheDocument();
  });

  it('Tydee slide is dated to the present and mentions the public launch', () => {
    render(SLIDES[6]);
    expect(screen.getByRole('heading', { name: 'Tydee' })).toBeInTheDocument();
    expect(screen.getByText('2025 — Present')).toBeInTheDocument();
    expect(screen.getByText(/Launched publicly in December 2026\./)).toBeInTheDocument();
  });

  it('shows Clanario and Watchedly after Tydee, each with its home page screenshot', () => {
    const { unmount } = render(SLIDES[8]);
    expect(screen.getByRole('heading', { name: 'Clanario' })).toBeInTheDocument();
    expect(screen.getByText('Founder')).toBeInTheDocument();
    expect(screen.getByAltText('Clanario home page')).toHaveAttribute(
      'src',
      expect.stringContaining('assets/clanario-home.webp')
    );
    unmount();

    render(SLIDES[9]);
    expect(screen.getByRole('heading', { name: 'Watchedly' })).toBeInTheDocument();
    expect(screen.getByText('Creator')).toBeInTheDocument();
    expect(screen.getByAltText('Watchedly home page')).toHaveAttribute(
      'src',
      expect.stringContaining('assets/watchedly-home.webp')
    );
  });
});
