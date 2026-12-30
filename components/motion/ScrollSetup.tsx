'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

/** Re-measures every scroll position after fonts load, on each page. */
export function ScrollSetup() {
  const pathname = usePathname();

  useEffect(() => {
    let live = true;
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (!live) return;
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }),
    );
    return () => {
      live = false;
    };
  }, [pathname]);

  return null;
}
