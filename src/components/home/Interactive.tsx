import { asset } from '../../lib/asset';
import styles from './Sections.module.css';

const SHOTS = [
  { file: 'photobooth-1', alt: 'Photobooth totem with the Plim Plim skin, attract screen' },
  {
    file: 'photobooth-2',
    alt: 'Photobooth totem with the Plim Plim skin, name screen with an on-screen keyboard',
  },
  {
    file: 'photobooth-3',
    alt: 'Photobooth totem with the Plim Plim skin, costume picker with four options',
  },
];

export function Interactive() {
  return (
    <section id="interactive" className={styles.interactive} aria-labelledby="interactive-title">
      <div className={styles.interactiveHead}>
        <div className={styles.interactiveHeadText}>
          <p className={styles.kickerOnInk}>{'// multimedia & visual art'}</p>
          <h2 id="interactive-title" className={styles.interactiveTitle}>
            Interactive pieces for events and spaces.
          </h2>
        </div>
        <p className={styles.interactiveLead}>
          Besides products, I build interactive work together with Doopler Studio in Buenos Aires:
          games for big screens and AI photo kiosks.
        </p>
      </div>

      <article className={styles.piece}>
        <img
          src={asset('assets/home/la-garra.webp')}
          alt="La Garra on a big screen: a claw over a pit of prizes, a QR code to join, and the phone controller with four arrows and a drop button"
          width={1680}
          height={720}
          loading="lazy"
          className={styles.pieceMedia}
        />
        <div className={styles.pieceText}>
          <p className={styles.pieceKind}>interactive game</p>
          <h3 className={styles.pieceTitle}>La Garra</h3>
          <p className={styles.pieceBody}>
            A claw machine for a projector, TV or LED wall. Players scan a QR code, queue, and move
            the claw from their own phone. No app to install, no internet needed.
          </p>
        </div>
      </article>

      <article className={`${styles.piece} ${styles.pieceReverse}`}>
        <div className={styles.pieceText}>
          <p className={styles.pieceKind}>AI kiosk · prototype · Plim Plim skin</p>
          <h3 className={styles.pieceTitle}>Photobooth totem</h3>
          <p className={styles.pieceBody}>
            An unattended kiosk for events. A guest walks up to a vertical touch screen, types a
            name, picks a costume and gets photographed. Shown here with the Plim Plim skin, where
            an AI model redraws the guest as a flat-vector character in the brand’s art style.
          </p>
          <p className={styles.pieceKind}>Electron · React · Gemini image editing</p>
        </div>
        <div className={`${styles.pieceMedia} ${styles.shots}`}>
          {SHOTS.map((shot) => (
            <img
              key={shot.file}
              src={asset(`assets/home/${shot.file}.webp`)}
              alt={shot.alt}
              width={720}
              height={1280}
              loading="lazy"
            />
          ))}
        </div>
      </article>
    </section>
  );
}
