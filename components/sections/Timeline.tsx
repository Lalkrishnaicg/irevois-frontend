'use client';

import { useRef } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { TimelineContent } from '@/content/types';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import styles from './Timeline.module.css';

/** Milestones either side of a dotted line on desktop, down its side on small screens. */
export function Timeline({ content }: { content: TimelineContent }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true } })
          .from('[data-dot]', { scale: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.25 }, 0.1)
          .from('[data-milestone]', { autoAlpha: 0, y: 24, duration: 1, ease: 'power3.out', stagger: 0.25 }, 0.2);
      });
    },
    { scope: ref },
  );

  return (
    <section id="parcours" className={styles.section}>
      <div className={`frame ${styles.inner}`}>
        <Reveal>
          <Eyebrow plain className={styles.eyebrow}>
            {content.eyebrow}
          </Eyebrow>
        </Reveal>
        <SplitHeading className={`heading ${styles.title}`}>{content.title}</SplitHeading>
        <ol ref={ref} className={styles.track}>
          {content.items.map((item) => (
            <li key={item.year}>
              <span data-dot className={styles.dot} aria-hidden="true" />
              <div data-milestone className={styles.milestone}>
                <p className={styles.year}>{item.year}</p>
                <h3>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
