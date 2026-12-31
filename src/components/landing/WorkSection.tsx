import { FlagshipProject } from './work/FlagshipProject';
import { GoalsetterVisual } from './work/GoalsetterVisual';
import { ClassroomVisual } from './work/ClassroomVisual';
import { TydeeVisual } from './work/TydeeVisual';
import { AceVisual } from './work/AceVisual';
import { WorkIndex } from './work/WorkIndex';
import { COMPACT_PROJECTS, NOW_BUILDING } from '../../data/compactProjects';
import styles from './WorkSection.module.css';

export function WorkSection() {
  return (
    <section id="work">
      <div data-surface="paper" className={styles.flagships}>
        <div className="shell">
          <header data-reveal="1" className={styles.header}>
            <div className="eyebrow">
              <span className="num">01</span>
              Selected work
            </div>
            <div className={styles.headerRow}>
              <h2 className={`display ${styles.title}`}>Thirteen projects, fifteen years.</h2>
              <p className={styles.headerNote}>
                Four flagships below — fintech, edtech, a startup of my own — then what I’m building
                now and the archive.
              </p>
            </div>
          </header>

          <FlagshipProject
            index="01"
            years="2021 — 2026"
            kind="FinTech · Flagship"
            title="Goalsetter"
            blurb="Banking and investing for the next generation. Four years on the flagship React Native app — from engineer to technical lead. 100K+ downloads."
            tags={['React Native', 'TypeScript', 'Technical Lead']}
          >
            <GoalsetterVisual />
          </FlagshipProject>

          <FlagshipProject
            index="02"
            years="2025 — 2026"
            kind="EdTech · Full-Stack"
            title="Goalsetter Classroom"
            blurb="Web apps and microservices bringing financial literacy into schools — built with agentic development and AI best practices: AI agents, MCP servers and local-LLM tools across delivery."
            tags={['TypeScript', 'Microservices', 'Agentic Development']}
            flip
            bleed={false}
          >
            <ClassroomVisual />
          </FlagshipProject>

          <FlagshipProject
            index="03"
            years="2025 — Present"
            kind="SaaS · Co-founder"
            title="Tydee"
            blurb="Multi-tenant platform for cleaning companies — web, admin and mobile. Co-founded and built end to end with agentic development and AI best practices: online booking, scheduling, crew clock-in and revenue. Launched publicly in December 2026."
            tags={['Node.js', 'React', 'React Native', 'Agentic Development']}
            link={{ label: 'tydee.io ↗', href: 'https://www.tydee.io/' }}
            bleed={false}
          >
            <TydeeVisual />
          </FlagshipProject>

          <FlagshipProject
            index="04"
            years="2021"
            kind="Retail · Lead"
            title="Ace Hardware Rewards"
            blurb="Rewards app built on the React Native starter I architected — performance profiling, analytics, engineering oversight."
            tags={['React Native', 'Performance', 'Analytics']}
            flip
          >
            <AceVisual />
          </FlagshipProject>

          <div className={styles.nowBuilding}>
            <header data-reveal="1" className={styles.indexHeader}>
              <div className="eyebrow">Now building</div>
              <p className={styles.indexNote}>
                2026 · products of my own and the agency I co-founded
              </p>
            </header>
            <WorkIndex projects={NOW_BUILDING} start={5} noteLabel="What it is" />
          </div>
        </div>
      </div>

      <div data-surface="band" className={styles.archive}>
        <div className="shell">
          <header data-reveal="1" className={styles.indexHeader}>
            <div className="eyebrow">Archive</div>
            <p className={styles.indexNote}>2010 — 2021 · six earlier products and games</p>
          </header>
          <WorkIndex projects={COMPACT_PROJECTS} start={5 + NOW_BUILDING.length} />
        </div>
      </div>
    </section>
  );
}
