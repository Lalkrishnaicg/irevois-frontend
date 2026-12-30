'use client';

import { useRef } from 'react';
import { CROSS_PATH } from '@/lib/brand-paths';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import { ribbonLegs, waveRing } from '@/lib/guilloche';
import styles from './Rosette.module.css';

const LINES = [261, 257.6, 200.4, 197.4, 151.8, 148.8, 100.2, 97.2];
const RIBBONS = [
  { legs: ribbonLegs({ outer: 248, inner: 214, folds: 72, width: 8.6 }), turn: 40 },
  { legs: ribbonLegs({ outer: 196, inner: 159, folds: 56, width: 9.4, offset: 0.5 }), turn: -55 },
  { legs: ribbonLegs({ outer: 140, inner: 110, folds: 36, width: 8.8 }), turn: 70 },
];
const WAVE = waveRing({ outer: 73, inner: 67, waves: 48 });

/** The banknote-style rosette. Unfurls on load; the rings counter-rotate as the page scrolls. */
export function Rosette({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const svgOrigin = '0 0';
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .set(ref.current, { visibility: 'visible' })
          .from('[data-line]', { drawSVG: '0%', duration: 1.8, ease: 'power2.inOut', stagger: 0.06 }, 0.1)
          .from('[data-ring]', { rotation: (i) => (i % 2 ? 60 : -60), autoAlpha: 0, svgOrigin, duration: 2.2, stagger: 0.14 }, 0.3)
          .from('[data-wave]', { drawSVG: '0%', duration: 1.6, ease: 'power2.inOut' }, 0.6)
          .from('[data-cross]', { scale: 0.4, rotation: -90, autoAlpha: 0, svgOrigin, duration: 1.5 }, 0.8);

        // Scroll rotation sits on outer groups so it never fights the entrance.
        gsap.utils.toArray<SVGGElement>('[data-turn]').forEach((group) => {
          gsap.to(group, {
            rotation: Number(group.dataset.turn),
            svgOrigin,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top-=300', scrub: 1 },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} viewBox="-265 -265 530 530" aria-hidden="true" className={`${styles.rosette} ${className}`} data-hero-intro="">
      {LINES.map((r) => (
        <circle key={r} data-line r={r} className={styles.line} />
      ))}
      {RIBBONS.map(({ legs, turn }) => (
        <g key={turn} data-turn={turn}>
          <g data-ring className={styles.ribbon}>
            {legs.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      ))}
      <g data-turn={-60}>
        <path data-wave d={WAVE} className={styles.wave} />
      </g>
      <path data-cross d={CROSS_PATH} className={styles.cross} />
    </svg>
  );
}
