import { asset } from '../lib/asset';

/** A project rendered as one index row. */
export interface CompactProject {
  date: string;
  title: string;
  description: string;
  image: string;
  /** public site the row title links out to */
  href?: string;
}

/** What I'm building now — newest first. */
export const NOW_BUILDING: CompactProject[] = [
  {
    date: '2026 — Present',
    title: 'Clanario',
    description:
      'Family organizer for health, money and lists — documents, medication reminders, shared calendar and budgets. In closed demo.',
    image: asset('assets/clanario-home.webp'),
    href: 'https://clanario.com/',
  },
  {
    date: '2026 — Present',
    title: 'Watchedly',
    description:
      'Web app and Chrome extension that tracks everything you watch on streaming, then suggests what to watch next.',
    image: asset('assets/watchedly-home.webp'),
    href: 'https://watchedly.app/',
  },
  {
    date: '2026 — Present',
    title: 'ThreeMangos',
    description:
      'Digital agency I co-founded in Buenos Aires — websites, e-commerce, custom software, mobile apps and AI automations.',
    image: asset('assets/threemangos-home.webp'),
    href: 'https://threemangos.agency/',
  },
];

/** Archive projects — newest first. */
export const COMPACT_PROJECTS: CompactProject[] = [
  {
    date: '2018 — 2021',
    title: 'Club Premier',
    description:
      "Aeromexico's loyalty platform — native SDK bridges (Lotame, SAS CI360, ThreatMetrix).",
    image: asset('assets/image4.webp'),
  },
  {
    date: '2017 — 2018',
    title: 'Aeromexico',
    description:
      'Legacy React web migrated to a performant native app — team of 12, tight deadlines.',
    image: asset('assets/image7.webp'),
  },
  {
    date: '2016 — 2017',
    title: 'Humber',
    description: 'Freight and merchants for truck drivers — GSM-network tracking via native SDK.',
    image: asset('assets/image9.webp'),
  },
  {
    date: '2016',
    title: 'Guía Arqui Buenos Aires',
    description: 'Architecture guide to Buenos Aires — Google Maps and a custom media carousel.',
    image: asset('assets/image10.webp'),
  },
  {
    date: '2013',
    title: 'Carrera Aérea · Disney',
    description: 'Air-racing mini game for Disney — Adobe AIR and ActionScript 3.',
    image: asset('assets/game-carrera.jpg'),
  },
  {
    date: '2010',
    title: 'Personal Taxi Dakar',
    description: '3D rally game with deep car customization, built on Adobe AIR.',
    image: asset('assets/game-dakar.jpg'),
  },
];
