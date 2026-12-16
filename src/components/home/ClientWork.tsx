import { CLIENT_WORK } from '../../data/home';
import shared from './Home.module.css';
import styles from './Sections.module.css';

export function ClientWork() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className={shared.sectionHead}>
        <h2 id="work-title" className={shared.sectionTitle}>
          Client work
        </h2>
        <p className={shared.sectionNote}>2010 — 2026 · engineer to technical lead</p>
      </div>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">years</th>
              <th scope="col">project</th>
              <th scope="col">what I did</th>
            </tr>
          </thead>
          <tbody>
            {CLIENT_WORK.map((project) => (
              <tr key={project.name}>
                <td className={styles.years}>{project.years}</td>
                <th scope="row">{project.name}</th>
                <td>{project.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
