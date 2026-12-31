import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutSection } from './AboutSection';

describe('AboutSection', () => {
  it('renders the statement, capabilities and stats', () => {
    render(<AboutSection />);
    expect(screen.getByRole('heading', { name: /Hands-on from code to team/ })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Forward deployed engineering',
      'AI & agentic development',
      'Mobile development',
      'Full-stack development',
    ]);
    expect(screen.getByText('15+')).toBeInTheDocument();
    expect(screen.getByText('20+')).toBeInTheDocument();
  });

  it('tells the forward deployed story in three paragraphs', () => {
    render(<AboutSection />);
    expect(
      screen.getByText(
        /ship products end to end — SaaS, e-commerce, fintech and edtech, native mobile apps/
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Today I work as a forward deployed engineer: close to the customer, from understanding the problem to the product running in production\. I co-founded Tydee and ThreeMangos, and I build my own products — Watchedly and Clanario\./
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/guided teams of up to twelve engineers/)).toBeInTheDocument();
  });

  it('describes the forward deployed and full-stack capabilities', () => {
    render(<AboutSection />);
    expect(
      screen.getByText(
        'Working next to the customer — scoping the problem, building the solution and putting it in production. Apps, SaaS, e-commerce and fintech.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'React and Next.js front ends, Node.js services, PostgreSQL, microservices and the integrations that hold products together.'
      )
    ).toBeInTheDocument();
  });
});
