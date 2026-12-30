import { cta } from '../shared/cta';
import { services } from '../shared/services';
import type { HeroContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Private Clients — Irévois',
  description: 'Each mandate is composed around the family — never around the programme.',
};

const hero: HeroContent = {
  eyebrow: 'Patrimoine & famille',
  title: 'Six disciplines, one atelier.',
  text: 'Each mandate is composed around the family — never around the programme.',
  primary: { label: 'Request a private consultation', href: '/contact-us' },
  secondary: { label: 'Le Parcours', href: '/le-parcours' },
};

export const privateClients = { meta, hero, services, cta };
