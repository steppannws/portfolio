import { CONTACT_EMAIL, SOCIALS } from '../../data/home';
import { asset } from '../../lib/asset';
import styles from './Sections.module.css';

export function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.contactText}>
        <p className={styles.kickerOnInk}>{'// contact'}</p>
        <h2 id="contact-title" className={styles.contactTitle}>
          Have a product to build?
        </h2>
      </div>
      <div className={styles.contactLinks}>
        <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
          {CONTACT_EMAIL}
        </a>
        <ul className={styles.socials}>
          {SOCIALS.map((social) => (
            <li key={social.href}>
              <a href={social.href} target="_blank" rel="noopener">
                {social.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Stepan Nikulenko</span>
      <a href={asset('portfolio/')}>previous site and portfolio deck →</a>
      <span>Buenos Aires, Argentina</span>
    </footer>
  );
}
