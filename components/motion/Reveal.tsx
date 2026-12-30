'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, motion, MOTION, useGSAP } from '@/lib/gsap';

type Props = {
  children: ReactNode;
  as?: 'div' | 'p' | 'ul' | 'section';
  className?: string;
  style?: CSSProperties;
  /** Animate the direct children one after another instead of the whole block. */
  stagger?: boolean;
  delay?: number;
  y?: number;
};

/** Fades content up once, when it scrolls into view. */
export function Reveal({ children, as: Tag = 'div', className, style, stagger, delay = 0, y = 26 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      gsap.matchMedia().add(MOTION, () => {
        gsap.from(stagger ? Array.from(el.children) : el, {
          autoAlpha: 0,
          y,
          delay,
          duration: motion.duration,
          ease: motion.ease,
          stagger: stagger ? motion.stagger : 0,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: el, start: motion.start, once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={className} style={style}>
      {children}
    </Tag>
  );
}
