'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

/** All animation runs inside these queries, so visitors who ask for reduced motion get the still design. */
export const MOTION = '(prefers-reduced-motion: no-preference)';
export const MOTION_DESKTOP = `${MOTION} and (min-width: 1200px)`;

/** One place to tune the feel of the whole site. */
export const motion = {
  ease: 'power3.out',
  duration: 1.1,
  stagger: 0.09,
  /** Where an element sits in the viewport when its entrance starts. */
  start: 'top 84%',
};

export { gsap, useGSAP, ScrollTrigger, SplitText };
