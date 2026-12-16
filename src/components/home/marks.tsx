import { useId } from 'react';
import type { Status } from '../../data/home';
import styles from './Home.module.css';

/** Watchedly's app icon: an amber tile with a play shape cut by two lines. */
export function WatchedlyMark({ size }: { size: number }) {
  const maskId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 128"
      width={size}
      height={size}
      className={styles.mark}
    >
      <mask id={maskId}>
        <polygon
          points="38,30 104,64 38,98"
          fill="#fff"
          stroke="#fff"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <rect x="24" y="45" width="96" height="8" />
        <rect x="24" y="75" width="96" height="8" />
      </mask>
      <rect width="128" height="128" rx="28" fill="#f2b83a" />
      <rect width="128" height="128" fill="#1a1400" mask={`url(#${maskId})`} />
    </svg>
  );
}

/** Filled dot for live, hollow ring for pre-launch, so the two differ by shape as well as text. */
export function StatusDot({ status }: { status: Status }) {
  return (
    <span aria-hidden="true" className={status === 'live' ? styles.dotLive : styles.dotHollow} />
  );
}

export function StatusPill({ status, label }: { status: Status; label?: string }) {
  return (
    <span className={styles.pill}>
      <StatusDot status={status} />
      {label ?? status}
    </span>
  );
}
