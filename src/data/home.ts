/** Content for the home page (`/`). The previous landing lives at `/portfolio/`. */

export const CONTACT_EMAIL = 'stepan.nikulenko@gmail.com';

export type Status = 'live' | 'pre-launch';

export interface NowItem {
  id: 'tydee' | 'threemangos' | 'watchedly' | 'clanario' | 'patio' | 'remotego';
  name: string;
  role: string;
  status: Status;
}

export const NOW: NowItem[] = [
  { id: 'tydee', name: 'Tydee', role: 'Co-founder, mobile lead', status: 'live' },
  { id: 'threemangos', name: 'ThreeMangos', role: 'Co-founder, digital agency', status: 'live' },
  { id: 'watchedly', name: 'Watchedly', role: 'Creator', status: 'live' },
  { id: 'clanario', name: 'Clanario', role: 'Founder, family organizer', status: 'pre-launch' },
  { id: 'patio', name: 'patio.', role: 'Creative spaces, Buenos Aires', status: 'pre-launch' },
  { id: 'remotego', name: 'RemoteGo', role: 'Time tracker for macOS', status: 'pre-launch' },
];

export interface Tool {
  name: string;
  kind: string;
  body: string;
  tone: 'ink' | 'card' | 'accent';
  link?: { label: string; href: string };
  note?: string;
}

export const TOOLS: Tool[] = [
  {
    name: 'llm-mode',
    kind: 'open source · macOS',
    body: 'Turns a spare Mac into a local LLM coding server with one command, and restores it with another. LM Studio, Ollama, llama.cpp or MLX over an SSH tunnel.',
    tone: 'ink',
    link: { label: 'GitHub ↗', href: 'https://github.com/steppannws/llm-mode' },
  },
  {
    name: 'Stray',
    kind: 'macOS menu bar app',
    body: 'Finds orphaned MCP servers and stray dev processes left behind by old coding sessions, so you can clean them up from the menu bar.',
    tone: 'card',
  },
  {
    name: 'video-studio',
    kind: 'internal tool',
    body: 'My pipeline for product videos. Reels and demos are written as code with Remotion, with generated voice, music and sound design.',
    tone: 'accent',
    note: 'Used for Tydee and Watchedly',
  },
];

export interface ClientProject {
  years: string;
  name: string;
  body: string;
}

export const CLIENT_WORK: ClientProject[] = [
  {
    years: '2021 — 2026',
    name: 'Goalsetter',
    body: 'Banking and investing for the next generation. Four years on the flagship React Native app, from engineer to technical lead. 100K+ downloads.',
  },
  {
    years: '2025 — 2026',
    name: 'Goalsetter Classroom',
    body: 'Web apps and microservices that bring financial literacy into schools. Canvas and Brightspace integrations over LTI.',
  },
  {
    years: '2021',
    name: 'Ace Hardware Rewards',
    body: 'Rewards app built on the React Native starter I architected. Performance profiling and analytics.',
  },
  {
    years: '2018 — 2021',
    name: 'Club Premier',
    body: "Aeromexico's loyalty platform. Native SDK bridges for Lotame, SAS CI360 and ThreatMetrix.",
  },
  {
    years: '2017 — 2018',
    name: 'Aeromexico',
    body: 'Legacy React web migrated to a fast native app, with a team of twelve.',
  },
  {
    years: '2016 — 2017',
    name: 'Humber',
    body: 'Freight and merchants for truck drivers. GSM-network tracking through a native SDK.',
  },
  {
    years: '2010 — 2016',
    name: 'Apps and games',
    body: 'Guía Arqui Buenos Aires, an air-racing mini game for Disney and the 3D rally game Personal Taxi Dakar.',
  },
];

export const CAPABILITIES = [
  {
    title: 'Forward deployed engineering',
    body: 'Next to the customer: scope the problem, build the solution and put it in production. From a blank repo to the App Store.',
  },
  {
    title: 'AI & agentic development',
    body: 'LLM integration, RAG pipelines, tool use, MCP servers and agentic workflows in real delivery.',
  },
  {
    title: 'Mobile & full-stack',
    body: 'React Native at scale, Swift and Kotlin bridges, React and Next.js front ends, Node.js services and PostgreSQL.',
  },
  {
    title: 'Technical leadership',
    body: 'Code standards, mentoring, and turning requirements into scope that ships.',
  },
];

export const SOCIALS = [
  { label: 'linkedin', href: 'https://www.linkedin.com/in/stepann/' },
  { label: 'github', href: 'https://github.com/steppannws' },
  { label: 'x', href: 'https://x.com/stepanws' },
  { label: 'instagram', href: 'https://www.instagram.com/stepn_____/' },
  { label: 'threads', href: 'https://www.threads.net/@stepn_____' },
];
