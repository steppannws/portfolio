import { useEffect, useRef } from 'react';
import { CONTACT_EMAIL, NOW } from '../../data/home';
import { Header } from './Header';
import { StatusDot } from './marks';
import styles from './Home.module.css';

/**
 * Draws the animated relief behind the header once three.js has loaded.
 * Without WebGL 2 the header keeps the gradient set in CSS.
 */
function useHeroShader() {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || typeof WebGL2RenderingContext === 'undefined') return;

    let cancelled = false;
    let stop: (() => void) | null = null;
    void import('../../lib/heroShader').then(({ startHeroShader }) => {
      if (!cancelled) stop = startHeroShader(canvas, host);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return { hostRef, canvasRef };
}

export function Hero() {
  const { hostRef, canvasRef } = useHeroShader();

  return (
    <header ref={hostRef} className={styles.hero}>
      <canvas ref={canvasRef} aria-hidden="true" className={styles.heroCanvas} />
      <Header />

      <div className={styles.heroText}>
        <p className={styles.kicker}>{'// Buenos Aires, working remote'}</p>
        <h1 className={styles.title}>Forward deployed engineer and product maker.</h1>
        <p className={styles.lead}>
          I’m Stepan Nikulenko. For fifteen years I’ve shipped mobile apps, backends and AI tools
          for fintech, edtech and travel companies. Now I work close to the customer as a forward
          deployed engineer, and I build products of my own and interactive pieces with Doopler
          Studio.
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
        <div className={styles.nowCards}>
          {NOW.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={styles.nowCard}>
              <span className={styles.nowHead}>
                <span className={styles.nowName}>{item.name}</span>
                <span className={styles.nowStatus} data-status={item.status}>
                  <StatusDot status={item.status} />
                  {item.status}
                </span>
              </span>
              <span className={styles.nowRole}>{item.role}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
