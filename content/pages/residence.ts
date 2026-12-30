import { cta } from '../shared/cta';
import { programmes } from '../shared/programmes';
import type { HeroContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Residence — Irévois',
  description: 'Programme terms, thresholds and availability evolve. Each is reviewed with you in a private consultation against the latest official guidance.',
};

const hero: HeroContent = {
  eyebrow: 'Résidence',
  title: 'Residency by investment.',
  text: 'Programme terms, thresholds and availability evolve. Each is reviewed with you in a private consultation against the latest official guidance.',
  primary: { label: 'Request a private consultation', href: '/contact-us' },
  secondary: { label: 'Explore programmes', href: '/programmes' },
};

export const residence = { meta, hero, programmes, cta };
