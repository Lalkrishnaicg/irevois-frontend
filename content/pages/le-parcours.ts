import { cta } from '../shared/cta';
import { journey } from '../shared/journey';
import { quote, values } from '../shared/quote';
import type { HeroContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Le Parcours — Irévois',
  description: 'One senior partner oversees each step personally — from the first private conversation to the day the passport is placed in your hands.',
};

const hero: HeroContent = {
  eyebrow: 'Le parcours',
  title: 'From first conversation to passport in hand.',
  text: 'One senior partner oversees each step personally — from the first private conversation to the day the passport is placed in your hands.',
  primary: { label: 'Request a private consultation', href: '/contact-us' },
  secondary: { label: 'Explore programmes', href: '/programmes' },
};

export const leParcours = { meta, hero, journey, quote, values, cta };
