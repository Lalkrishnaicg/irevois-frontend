'use client';

import { useRef, type ElementType } from 'react';
import { gsap, motion, MOTION, SplitText, useGSAP } from '@/lib/gsap';

type Props = {
  children: string;
  as?: ElementType;
  className?: string;
  /** `load` plays straight away (hero); `scroll` waits until the heading is in view. */
  on?: 'load' | 'scroll';
};

/** Heading whose lines rise out of a mask, one after another. */
export function SplitHeading({ children, as: Tag = 'h2', className, on = 'scroll' }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current!;
      gsap.matchMedia().add(MOTION, () => {
        let split: SplitText | undefined;
        let cancelled = false;
        // Lines can only be measured once the web font is in.
        const run = contextSafe!(() => {
          if (cancelled) return;
          split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
          gsap.set(el, { visibility: 'visible' });
          gsap.from(split.lines, {
            yPercent: 115,
            duration: 1.25,
            ease: 'power4.out',
            stagger: 0.12,
            delay: on === 'load' ? 0.15 : 0,
            onComplete: () => split?.revert(),
            scrollTrigger: on === 'scroll' ? { trigger: el, start: motion.start, once: true } : undefined,
          });
        });
        document.fonts.ready.then(run);
        return () => {
          cancelled = true;
          split?.revert();
        };
      });
    },
    { scope: ref, dependencies: [children] },
  );

  return (
    <Tag ref={ref} className={className} data-hero-intro={on === 'load' ? '' : undefined}>
      {children}
    </Tag>
  );
}
