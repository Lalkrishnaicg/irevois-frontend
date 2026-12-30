'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, MOTION, ScrollTrigger } from '@/lib/gsap';

/** Only with a mouse or trackpad: phones and tablets already scroll smoothly by themselves. */
const SMOOTH = `${MOTION} and (hover: hover) and (pointer: fine)`;

/** How quickly the page catches up with the wheel, from 0 to 1. Lower is softer, higher is more direct. */
const RESPONSE = 0.12;

/** The running instance, or null where the browser scrolls by itself. */
let lenis: Lenis | null = null;

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: window.matchMedia(MOTION).matches ? 'smooth' : 'instant' });
}

/** Softens wheel scrolling. The page still scrolls natively, so the fixed header and jump links keep working. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(SMOOTH, () => {
      const scroll = new Lenis({ lerp: RESPONSE, allowNestedScroll: true, stopInertiaOnNavigate: true });
      const tick = (time: number) => scroll.raf(time * 1000);
      scroll.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      lenis = scroll;

      // Glide to #links on the page. The browser's own jump is stopped first, or it would flash the target.
      const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = (event.target as Element).closest?.('a')?.getAttribute('href');
        const target = hash?.startsWith('#') ? document.getElementById(hash.slice(1)) : null;
        if (!hash || !target) return;
        event.preventDefault();
        window.history.pushState(null, '', hash);
        scroll.scrollTo(target, {
          onComplete: () => {
            // Keyboard and screen reader users carry on from the target, as after a normal jump.
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            target.style.outline = 'none';
            target.focus({ preventScroll: true });
          },
        });
      };
      document.addEventListener('click', onClick);
      return () => {
        document.removeEventListener('click', onClick);
        gsap.ticker.remove(tick);
        scroll.destroy();
        lenis = null;
      };
    });
    return () => media.revert();
  }, []);

  // A new page has a new height.
  useEffect(() => lenis?.resize(), [pathname]);

  return null;
}
