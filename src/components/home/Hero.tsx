import { CONTACT_EMAIL, NOW, type NowItem } from '../../data/home';
import { StatusDot, WatchedlyMark } from './marks';
import styles from './Home.module.css';

function NowIcon({ id }: { id: NowItem['id'] }) {
  if (id === 'watchedly') return <WatchedlyMark size={44} />;
  const glyph = { tydee: 't', patio: 'p.', remotego: 'RG' }[id];
  return (
    <span aria-hidden="true" className={`${styles.nowIcon} ${styles[`nowIcon-${id}`]}`}>
      {glyph}
    </span>
  );
}

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <p className={styles.kicker}>{'// Buenos Aires, working remote'}</p>
        <h1 className={styles.title}>Software engineer and product maker.</h1>
        <p className={styles.lead}>
          I’m Stepan Nikulenko. For fifteen years I’ve shipped mobile apps, backends and AI tools
          for fintech, edtech and travel companies. Now I build products of my own, and interactive
          pieces with Doopler Studio.
        </p>
        <div className={styles.actions}>
          <a href="#products" className={styles.buttonPrimary}>
            See what I build ↓
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.buttonSecondary}>
            Email me
          </a>
        </div>
      </div>

      <div className={styles.now}>
        <p className={styles.nowLabel}>right now</p>
        {NOW.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={styles.nowRow}>
            <NowIcon id={item.id} />
            <span className={styles.nowBody}>
              <span className={styles.nowName}>{item.name}</span>
              <span className={styles.nowRole}>{item.role}</span>
            </span>
            <span className={styles.nowStatus}>
              <StatusDot status={item.status} />
              {item.status}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
