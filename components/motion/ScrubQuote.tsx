'use client';

import { useRef } from 'react';
import { gsap, MOTION, SplitText, useGSAP } from '@/lib/gsap';

/** Quotation that inks in word by word, tied to the scroll position. */
export function ScrubQuote({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLQuoteElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const split = SplitText.create(ref.current, { type: 'words' });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: ref.current, start: 'top 82%', end: 'bottom 58%', scrub: 0.5 },
          },
        );
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <blockquote ref={ref} className={className}>
      {children}
    </blockquote>
  );
}
