'use client';

import { useRef } from 'react';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { CtaContent } from '@/content/types';
import { gsap, MOTION_DESKTOP, useGSAP } from '@/lib/gsap';
import styles from './Cta.module.css';

/** Closing call to action. The staggered photos drift into the design's positions as the section centres. */
export function Cta({ content }: { content: CtaContent }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_DESKTOP, () => {
        gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el, i) => {
          gsap.from(el, {
            y: i % 2 ? 110 : -50,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'center 55%', scrub: 0.8 },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={`frame ${styles.cta}`} data-white="">
      <div className={styles.copy}>
        <Reveal>
          <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading className="heading">{content.title}</SplitHeading>
        <Reveal className={styles.after}>
          <p>{content.text}</p>
          <Button link={content.button} />
        </Reveal>
      </div>
      <div className={styles.images}>
        {content.images.map((image, i) => (
          <div key={image.src} data-drift>
            <ImageReveal image={image} sizes="(max-width: 1199px) 25vw, 158px" className={styles.image} delay={i * 0.1} />
          </div>
        ))}
      </div>
    </section>
  );
}
