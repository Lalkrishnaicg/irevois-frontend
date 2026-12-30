import { cta } from '../shared/cta';
import { programmes } from '../shared/programmes';
import type { HeroContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Programmes — Irévois',
  description: 'Programme terms, thresholds and availability evolve. Each is reviewed with you in a private consultation against the latest official guidance.',
};

const hero: HeroContent = {
  eyebrow: 'Les programmes',
  title: 'Citizenship and residence, region by region.',
  text: 'Programme terms, thresholds and availability evolve. Each is reviewed with you in a private consultation against the latest official guidance.',
  primary: { label: 'Request a private consultation', href: '/contact-us' },
  secondary: { label: 'About us', href: '/about-us' },
};

export const programmesPage = { meta, hero, programmes, cta };
