import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { WorkSection } from './WorkSection';

const FLAGSHIPS = ['Goalsetter', 'Goalsetter Classroom', 'Tydee', 'Ace Hardware Rewards'];

const NOW_BUILDING = [
  { title: 'Clanario', href: 'https://clanario.com/' },
  { title: 'Watchedly', href: 'https://watchedly.app/' },
  { title: 'ThreeMangos', href: 'https://threemangos.agency/' },
];

const ARCHIVE = [
  'Club Premier',
  'Aeromexico',
  'Humber',
  'Guía Arqui Buenos Aires',
  'Carrera Aérea · Disney',
  'Personal Taxi Dakar',
];

/** true when `later` comes after `earlier` in the document */
const follows = (earlier: Element, later: Element) =>
  Boolean(earlier.compareDocumentPosition(later) & Node.DOCUMENT_POSITION_FOLLOWING);

describe('WorkSection', () => {
  it('renders four flagships, three now-building rows and the six archive rows', () => {
    render(<WorkSection />);
    [...FLAGSHIPS, ...NOW_BUILDING.map((row) => row.title), ...ARCHIVE].forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(13);
  });

  it('counts the projects in its header and names every block in the note', () => {
    render(<WorkSection />);
    expect(
      screen.getByRole('heading', { name: 'Thirteen projects, fifteen years.' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Four flagships below — fintech, edtech, a startup of my own — then what I’m building now and the archive.'
      )
    ).toBeInTheDocument();
  });

  it('places the now-building block between the flagships and the archive', () => {
    render(<WorkSection />);
    const block = screen.getByText('Now building');
    expect(
      screen.getByText('2026 · products of my own and the agency I co-founded')
    ).toBeInTheDocument();
    expect(follows(screen.getByRole('heading', { name: 'Ace Hardware Rewards' }), block)).toBe(
      true
    );
    expect(follows(block, screen.getByText('Archive'))).toBe(true);
    expect(follows(block, screen.getByRole('heading', { name: 'Clanario' }))).toBe(true);
    expect(
      follows(screen.getByRole('heading', { name: 'ThreeMangos' }), screen.getByText('Archive'))
    ).toBe(true);
  });

  it('describes what is being built now, newest first', () => {
    render(<WorkSection />);
    expect(
      screen.getByText(
        'Family organizer for health, money and lists — documents, medication reminders, shared calendar and budgets. In closed demo.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Web app and Chrome extension that tracks everything you watch on streaming, then suggests what to watch next.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Digital agency I co-founded in Buenos Aires — websites, e-commerce, custom software, mobile apps and AI automations.'
      )
    ).toBeInTheDocument();
    expect(screen.getAllByText('2026 — Present')).toHaveLength(3);
  });

  it('numbers the rows on from the flagships: now building, then the archive', () => {
    render(<WorkSection />);
    const row = (title: string) =>
      within(screen.getByRole('heading', { name: title }).parentElement as HTMLElement);
    expect(row('Clanario').getByText('05')).toBeInTheDocument();
    expect(row('Watchedly').getByText('06')).toBeInTheDocument();
    expect(row('ThreeMangos').getByText('07')).toBeInTheDocument();
    expect(row('Club Premier').getByText('08')).toBeInTheDocument();
    expect(row('Personal Taxi Dakar').getByText('13')).toBeInTheDocument();
  });

  it('links each now-building row out in a new tab', () => {
    render(<WorkSection />);
    NOW_BUILDING.forEach(({ title, href }) => {
      const link = screen.getByRole('link', { name: title });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('keeps the archive rows as plain titles without links', () => {
    render(<WorkSection />);
    ARCHIVE.forEach((title) => {
      expect(screen.queryByRole('link', { name: title })).not.toBeInTheDocument();
    });
    expect(screen.getByText('2010 — 2021 · six earlier products and games')).toBeInTheDocument();
  });

  it('presents Tydee as a launched SaaS', () => {
    render(<WorkSection />);
    const tydee = within(screen.getByRole('heading', { name: 'Tydee' }).closest('article')!);
    expect(tydee.getByText('2025 — Present')).toBeInTheDocument();
    expect(tydee.getByText('SaaS · Co-founder')).toBeInTheDocument();
    expect(
      tydee.getByText(
        'Multi-tenant platform for cleaning companies — web, admin and mobile. Co-founded and built end to end with agentic development and AI best practices: online booking, scheduling, crew clock-in and revenue. Launched publicly in December 2026.'
      )
    ).toBeInTheDocument();
  });

  it('links the Tydee flagship out to the product', () => {
    render(<WorkSection />);
    expect(screen.getByRole('link', { name: /tydee\.io/ })).toHaveAttribute(
      'href',
      'https://www.tydee.io/'
    );
  });
});
