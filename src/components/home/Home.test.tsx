import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { CLIENT_WORK, CONTACT_EMAIL } from '../../data/home';
import { Home } from './Home';

describe('Home', () => {
  it('leads with the positioning, the products and the agency', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Forward deployed engineer and product maker.',
      })
    ).toBeInTheDocument();

    const products = screen.getByRole('region', { name: 'Products and tools' });
    for (const title of [
      'Software to run a cleaning business.',
      'Everything you watch, in one library.',
      'Creative spaces by the hour, day or month.',
      'Track honestly. Invoice instantly.',
      'A family’s health, money and lists in one place.',
      'We design, build and launch digital products.',
    ]) {
      expect(within(products).getByRole('heading', { name: title })).toBeInTheDocument();
    }
  });

  it('links the products that have a public site', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: 'tydee.io ↗' })).toHaveAttribute(
      'href',
      'https://www.tydee.io/'
    );
    expect(screen.getByRole('link', { name: 'watchedly.app ↗' })).toHaveAttribute(
      'href',
      'https://watchedly.app'
    );
    expect(screen.getByRole('link', { name: 'clanario.com ↗' })).toHaveAttribute(
      'href',
      'https://clanario.com/'
    );
    expect(screen.getByRole('link', { name: 'threemangos.agency ↗' })).toHaveAttribute(
      'href',
      'https://threemangos.agency/'
    );
    expect(screen.getAllByText('Launching soon')).toHaveLength(2);
  });

  it('opens project links in a new tab', () => {
    render(<Home />);
    for (const name of [
      'tydee.io ↗',
      'watchedly.app ↗',
      'clanario.com ↗',
      'threemangos.agency ↗',
      'GitHub ↗',
    ]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener');
    }
  });

  it('points every "right now" row at its product tile', () => {
    const { container } = render(<Home />);
    for (const id of ['tydee', 'threemangos', 'watchedly', 'clanario', 'patio', 'remotego']) {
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

  it('states the forward deployed positioning in About', () => {
    render(<Home />);
    const about = screen.getByRole('region', { name: 'Hands-on, from idea to release.' });
    expect(
      within(about).getByText(/Today I work as a forward deployed engineer: close to the customer/)
    ).toBeInTheDocument();
    expect(
      within(about).getByRole('heading', { name: 'Forward deployed engineering' })
    ).toBeInTheDocument();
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
