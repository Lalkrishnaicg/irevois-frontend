import { site } from '@/content/site';
import { MARK_PATH, WORD_PATH } from '@/lib/brand-paths';
import styles from './Logo.module.css';

/** Irévois logo. Takes its colour from the text colour; `inverse` also lightens the tagline. */
export function Logo({ inverse, className = '' }: { inverse?: boolean; className?: string }) {
  return (
    <svg
      viewBox="2 -2 316 72"
      role="img"
      aria-label={`${site.name}, ${site.tagline}`}
      className={`${inverse ? styles.inverse : ''} ${className}`}
      fill="currentColor"
    >
      <path d={MARK_PATH} transform="translate(35 35)" />
      {/* The header lockup sets the name slightly lower against the mark than the footer one. */}
      <g transform={inverse ? undefined : 'translate(1 6.6)'}>
        <path d={WORD_PATH} transform="translate(69 0)" />
        <path d="M145 7.2 151.4.4Q154-1.2 155.3.6 156 2.4 153.6 3.7L146 7.6Z" />
        <g className={styles.tagline}>
          <rect x="72" y="51.8" width="19" height="1.9" rx=".9" />
          <path d="M272 51.8H300L313 52.5V53L300 53.7H272Z" />
          <text x="97.5" y="56.6" textLength="170" lengthAdjust="spacing">
            {site.tagline.toUpperCase()}
          </text>
        </g>
      </g>
    </svg>
  );
}
