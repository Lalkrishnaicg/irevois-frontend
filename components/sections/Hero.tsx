'use client';

import { useRef } from 'react';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Rosette } from '@/components/ui/Rosette';
import type { HeroContent } from '@/content/types';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import styles from './Hero.module.css';

/** Opening section of every page. The four pillars only show when the content has them. */
export function Hero({ content }: { content: HeroContent }) {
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
    <section ref={ref} className="frame">
      <div className={styles.hero}>
        <div className={styles.main}>
          <div className={styles.copy}>
            <div data-fade data-hero-intro="">
              <Eyebrow dash className={styles.eyebrow}>
                {content.eyebrow}
              </Eyebrow>
            </div>
            <SplitHeading as="h1" on="load" className="heading">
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
          <Rosette className={styles.rosette} />
        </div>
        {content.pillars && (
          <ul className={styles.pillars}>
            {content.pillars.map((pillar) => (
              <li key={pillar.title}>
                <div data-fade data-hero-intro="">
                  <h2>{pillar.title}</h2>
                  <p>{pillar.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
