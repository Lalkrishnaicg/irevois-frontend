'use client';

import { useEffect, useState } from 'react';
import { scrollToTop } from '@/components/motion/SmoothScroll';
import { Icon } from './Icon';
import styles from './BackToTop.module.css';

/** Round button in the corner. Shows once the visitor is a screen down the page. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button type="button" className={`${styles.button} ${shown ? styles.shown : ''}`} aria-label="Back to top" onClick={scrollToTop}>
      <Icon name="arrow" />
    </button>
  );
}
