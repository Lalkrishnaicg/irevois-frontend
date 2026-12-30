'use client';

import { useRef } from 'react';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Rosette } from '@/components/ui/Rosette';
import type { HeroContent } from '@/content/types';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import styles from './CreamHero.module.css';

/** Centred opening on cream, with the rosette rising behind it. The header turns cream to match. */
export function CreamHero({ content }: { content: HeroContent }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(
          '[data-fade]',
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.45, clearProps: 'transform' },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={styles.hero} data-cream-hero="">
      <div className={styles.rosette}>
        <Rosette />
      </div>
      <div className={styles.copy}>
        <div data-fade data-hero-intro="">
          <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
        </div>
        <SplitHeading as="h1" on="load" className={`heading ${styles.title}`}>
          {content.title}
        </SplitHeading>
        <p data-fade data-hero-intro="" className={styles.text}>
          {content.text}
        </p>
        <div data-fade data-hero-intro="" className={styles.actions}>
          <Button link={content.primary} />
          {content.secondary && <Button link={content.secondary} variant="outline" />}
        </div>
      </div>
    </section>
  );
}
