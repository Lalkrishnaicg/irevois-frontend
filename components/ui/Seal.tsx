'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import styles from './Seal.module.css';

/** Wax seal that is pressed onto the page when it scrolls into view. `impact` adds a rebound and a ring spreading from it. */
export function Seal({ className, impact }: { className?: string; impact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const press = gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: impact ? 'top 68%' : 'top 80%', once: true } })
        .from(ref.current, { scale: impact ? 2.1 : 1.7, rotation: -22, autoAlpha: 0, duration: 0.9, ease: 'power4.in' });
      if (!impact) return;
      press
        .to(ref.current, { scale: 0.94, duration: 0.09, ease: 'power2.out' })
        .to(ref.current, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.55)' })
        .fromTo('[data-ring]', { scale: 0.85, opacity: 0.55 }, { scale: 2, opacity: 0, duration: 1.5, ease: 'power3.out', stagger: 0.16 }, 0.9);
    });
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      {impact && [0, 1].map((ring) => <span key={ring} data-ring="" className={styles.ring} />)}
      <Image src="/images/seal.png" alt="" width={402} height={430} />
    </div>
  );
}
