'use client';

import { useRef } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';

/** Icon whose strokes are drawn when it scrolls into view. */
export function DrawIcon({ name, className }: { name: IconName; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true } });
        timeline.from('[data-stroke]', { drawSVG: '0%', duration: 1.5, ease: 'power2.inOut', stagger: 0.05 });
        if (ref.current!.querySelector('[data-fill]')) {
          timeline.from('[data-fill]', { autoAlpha: 0, duration: 0.5, stagger: 0.08 }, '-=0.6');
        }
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      <Icon name={name} />
    </span>
  );
}
