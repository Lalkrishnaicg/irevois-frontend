'use client';

import { useRef } from 'react';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';

/** Number that counts up to its value once, when it scrolls into view. */
export function CountUp({ value, suffix, className }: { value: number; suffix: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    gsap.matchMedia().add(MOTION, () => {
      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration: 1.8,
        ease: 'power2.out',
        snap: { n: 1 },
        onUpdate: () => {
          el.textContent = `${counter.n}${suffix}`;
        },
        scrollTrigger: { trigger: el, start: motionStart, once: true },
      });
      return () => {
        el.textContent = `${value}${suffix}`;
      };
    });
  });

  return (
    <span className={className}>
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span ref={ref} aria-hidden="true">{`${value}${suffix}`}</span>
    </span>
  );
}

const motionStart = 'top 88%';
