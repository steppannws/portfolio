import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { CLIENT_WORK, CONTACT_EMAIL } from '../../data/home';
import { Home } from './Home';

describe('Home', () => {
  it('leads with the positioning and the four products', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Software engineer and product maker.' })
    ).toBeInTheDocument();

    const products = screen.getByRole('region', { name: 'Products and tools' });
    for (const title of [
      'Software to run a cleaning business.',
      'Everything you watch, in one library.',
      'Creative spaces by the hour, day or month.',
      'Track honestly. Invoice instantly.',
    ]) {
      expect(within(products).getByRole('heading', { name: title })).toBeInTheDocument();
    }
  });

  it('links only the products that are live', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: 'tydee.io ↗' })).toHaveAttribute(
      'href',
      'https://www.tydee.io/'
    );
    expect(screen.getByRole('link', { name: 'watchedly.app ↗' })).toHaveAttribute(
      'href',
      'https://watchedly.app'
    );
    expect(screen.getAllByText('Launching soon')).toHaveLength(2);
  });

  it('opens project links in a new tab', () => {
    render(<Home />);
    for (const name of ['tydee.io ↗', 'watchedly.app ↗', 'GitHub ↗']) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener');
    }
  });

  it('points every "right now" row at its product tile', () => {
    const { container } = render(<Home />);
    for (const id of ['tydee', 'watchedly', 'patio', 'remotego']) {
      expect(container.querySelector(`a[href="#${id}"]`)).not.toBeNull();
      expect(container.querySelector(`article#${id}`)).not.toBeNull();
    }
  });

  it('keeps the header readable without WebGL: the shader canvas is decoration only', () => {
    const { container } = render(<Home />);
    const canvas = container.querySelector('header canvas');
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(canvas).not.toHaveAttribute('data-live');
    expect(screen.getByRole('navigation', { name: 'Sections' })).toBeInTheDocument();
  });

  it('lists the client work as a table', () => {
    render(<Home />);
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(CLIENT_WORK.length + 1);
    expect(within(table).getByRole('rowheader', { name: 'Goalsetter' })).toBeInTheDocument();
  });

  it('offers the contact email and a way back to the previous site', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}`
    );
    expect(screen.getByRole('link', { name: /previous site/ })).toHaveAttribute(
      'href',
      '/portfolio/'
    );
  });
});
