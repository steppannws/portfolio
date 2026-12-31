import type { CompactProject } from '../../../data/compactProjects';
import styles from './WorkIndex.module.css';

interface WorkIndexProps {
  projects: CompactProject[];
  /** number of the first row — the rows keep counting on from the blocks above */
  start: number;
  /** heading of the description column */
  noteLabel?: string;
}

/** Index rows — one line per project, thumbnail on hover. */
export function WorkIndex({ projects, start, noteLabel = 'What it was' }: WorkIndexProps) {
  return (
    <div className={styles.list}>
      <div className={styles.head} aria-hidden="true">
        <span>№</span>
        <span>Project</span>
        <span>{noteLabel}</span>
        <span>Year</span>
      </div>
      {projects.map((project, i) => (
        <div key={project.title} data-reveal="1" className={styles.row}>
          <span className={styles.num}>{String(i + start).padStart(2, '0')}</span>
          <h3 className={styles.title}>
            {project.href ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {project.title}
                <span aria-hidden="true" className={styles.out}>
                  ↗
                </span>
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className={styles.note}>{project.description}</p>
          <span className={styles.year}>{project.date}</span>
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={styles.thumb}
          />
        </div>
      ))}
    </div>
  );
}
