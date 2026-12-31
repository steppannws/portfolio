import { CAPABILITIES } from '../../data/home';
import shared from './Home.module.css';
import styles from './Sections.module.css';

export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.aboutText}>
        <h2 id="about-title" className={shared.sectionTitle}>
          Hands-on, from idea to release.
        </h2>
        <p>
          It started with the first computer my father brought home, which I took apart piece by
          piece. Fifteen years later I design and ship products end to end: mobile apps, SaaS,
          e-commerce and fintech, with Node.js services and AI agents that do real work.
        </p>
        <p>
          Today I work as a forward deployed engineer: close to the customer, from understanding the
          problem to the product running in production. I co-founded Tydee and ThreeMangos.
        </p>
        <p>
          As technical lead at Goalsetter and lead developer at MediaMonks I guided teams of up to
          twelve engineers.
        </p>
      </div>
      <div className={styles.capabilities}>
        {CAPABILITIES.map((item) => (
          <div key={item.title} className={styles.capability}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
