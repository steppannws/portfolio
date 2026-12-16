import styles from './Home.module.css';

const LINKS = [
  { label: 'products', href: '#products' },
  { label: 'interactive', href: '#interactive' },
  { label: 'work', href: '#work' },
  { label: 'about', href: '#about' },
];

/** The bar at the top of the hero: name, section links and availability. */
export function Header() {
  return (
    <div className={styles.bar}>
      <a href="#top" className={styles.brand}>
        Stepan Nikulenko
      </a>
      <nav className={styles.nav} aria-label="Sections">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className={styles.navLink}>
            {link.label}
          </a>
        ))}
        <a href="#contact" className={styles.status}>
          <span aria-hidden="true" className={styles.dotLive} />
          open to work
        </a>
      </nav>
    </div>
  );
}
