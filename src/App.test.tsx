import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders all landing sections', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Work' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Thirteen projects, fifteen years/ })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Hands-on from code to team/ })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /build something great together/ })
    ).toBeInTheDocument();
    expect(screen.getByText('© 2026 Stepan Nikulenko')).toBeInTheDocument();
  });

  it('counts exactly the products the work section shows', () => {
    const { container } = render(<App />);
    const shown = container.querySelectorAll('#work h3').length;
    expect(shown).toBe(13);
    expect(screen.getByText('Products on this page').previousElementSibling).toHaveTextContent(
      String(shown)
    );
  });
});
