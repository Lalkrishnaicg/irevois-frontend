'use client';

import { useRef } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import type { JourneyContent, StepItem } from '@/content/types';
import { gsap, MOTION_DESKTOP, useGSAP } from '@/lib/gsap';
import styles from './Journey.module.css';

function StepCard({ step }: { step: StepItem }) {
  return (
    <li className={styles.card} data-card>
      <span className={styles.number} aria-hidden="true">
        {step.number}
      </span>
      <Icon name={step.icon} className={`${styles.icon} ${styles[step.icon] ?? ''}`} />
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </li>
  );
}

/**
 * On desktop the section pins and each scroll step lays the next card over the last.
 * On tablets, or with reduced motion, the cards are a plain list; on phones a row to swipe.
 */
export function Journey({ content }: { content: JourneyContent }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_DESKTOP, () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]');
        if (cards.length < 2) return;

        const timeline = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: '[data-pin]',
            start: 'center center+=40', // a little low, to clear the fixed header
            end: () => `+=${(cards.length - 1) * window.innerHeight * 0.65}`,
            pin: ref.current,
            scrub: 0.6,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });
        cards.slice(1).forEach((card, i) => {
          timeline
            .fromTo(card, { yPercent: 45, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1 }, i * 1.35 + 0.2)
            .to(cards[i], { scale: 0.94, yPercent: -7, autoAlpha: 0 }, '<');
        });
        timeline.to({}, { duration: 0.35 });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={styles.section} data-white="">
      <div className={`frame ${styles.journey}`} data-pin>
        <div className={styles.copy}>
          <Reveal>
            <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="heading">{content.title}</SplitHeading>
          <Reveal as="p" className={styles.text}>
            {content.text}
          </Reveal>
        </div>
        <ol className={`swipe ${styles.cards}`}>
          {content.steps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </ol>
      </div>
    </section>
  );
}
