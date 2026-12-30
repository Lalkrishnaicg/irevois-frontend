'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { ImageItem } from '@/content/types';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import styles from './ImageReveal.module.css';

type Props = { image: ImageItem; sizes: string; className?: string; delay?: number };

/** Photo that is uncovered from the bottom up while the picture inside settles into its crop. */
export function ImageReveal({ image, sizes, className = '', delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ delay, scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true } })
          .from('[data-clip]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' })
          .from('img', { scale: 1.25, duration: 1.7, ease: 'power3.out' }, 0.15);
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`${styles.frame} ${className}`}>
      <div data-clip className={styles.clip}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} quality={90} />
      </div>
    </div>
  );
}
