import styles from './slides.module.css';

const CARDS = [
  {
    index: '01',
    title: 'AI & Agentic',
    body: 'AI agents, MCP servers and agentic workflows — the way I build products like Goalsetter Classroom and Tydee.',
  },
  {
    index: '02',
    title: 'Mobile',
    body: 'React Native at scale, native Swift and Kotlin bridges, release pipelines and performance work.',
  },
  {
    index: '03',
    title: 'Full-Stack',
    body: 'React and Next.js front ends, Node.js services, PostgreSQL, microservices and the integrations that hold products together.',
  },
];

const TOOLKIT = [
  'React Native',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'LTI · LMS',
  'AI Agents · MCP',
  'Claude Code · Local LLM',
  'CI/CD · Bitrise',
];

export function FocusSlide() {
  return (
    <div className={`${styles.slide} ${styles.focusSlide}`}>
      <div className={styles.focusHeader}>
        <div>
          <div className={styles.kicker}>Focus</div>
          <h2 className={styles.focusTitle}>What I build.</h2>
        </div>
        <p className={styles.focusLede}>
          Products taken to production, close to the customer — mobile apps, SaaS, e-commerce and
          fintech.
        </p>
      </div>
      <div className={styles.focusCards}>
        {CARDS.map((card) => (
          <div key={card.index} className={styles.focusCard}>
            <div className={styles.focusCardIndex}>{card.index}</div>
            <div className={styles.focusCardTitle}>{card.title}</div>
            <p className={styles.focusCardBody}>{card.body}</p>
          </div>
        ))}
      </div>
      <div className={styles.toolkit}>
        <div className={styles.toolkitLabel}>Toolkit</div>
        <div className={styles.pills}>
          {TOOLKIT.map((tool) => (
            <span key={tool} className={styles.pill}>
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
