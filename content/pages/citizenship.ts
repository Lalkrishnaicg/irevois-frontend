import { cta } from '../shared/cta';
import { programmes } from '../shared/programmes';
import type { HeroContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Citizenship — Irévois',
  description: 'A second nationality through government-approved programmes — selected for passport strength, family inclusion and long-term stability.',
};

const hero: HeroContent = {
  eyebrow: 'Citoyenneté',
  title: 'Citizenship by investment.',
  text: 'A second nationality through government-approved programmes — selected for passport strength, family inclusion and long-term stability.',
  primary: { label: 'Request a private consultation', href: '/contact-us' },
  secondary: { label: 'Explore programmes', href: '/programmes' },
};

export const citizenship = { meta, hero, programmes, cta };
