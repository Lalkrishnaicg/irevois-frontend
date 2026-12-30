import { cta } from '../shared/cta';
import { blogs } from '../shared/blogs';
import { journey } from '../shared/journey';
import { programmes } from '../shared/programmes';
import { quote, values } from '../shared/quote';
import { services } from '../shared/services';
import type { AboutContent, HeroContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Irévois — Citizenship & residency, curated with Parisian discretion',
  description:
    'Irévois advises private families, principals and entrepreneurs on second citizenship and residency by investment.',
};

const hero: HeroContent = {
  eyebrow: 'Maison de mobilité internationale',
  title: 'Citizenship & residency, curated with Parisian discretion.',
  text: 'Irévois advises private families, principals and entrepreneurs on second citizenship, residency by investment and the quiet architecture of a life lived across borders.',
  primary: { label: 'Request a private consultation', href: '/contact-us' },
  secondary: { label: 'Explore programmes', href: '/programmes' },
  pillars: [
    { title: 'Citoyenneté', text: 'Citizenship by investment' },
    { title: 'Résidence', text: 'Residency by investment' },
    { title: 'Patrimoine', text: 'Wealth & tax coordination' },
    { title: 'Famille', text: 'Family & succession planning' },
  ],
};

const about: AboutContent = {
  eyebrow: 'I · La maison',
  title: 'A Parisian house for the globally rooted family.',
  image: { src: '/images/family.jpg', alt: 'A father carrying his laughing son on his shoulders in an autumn park' },
  paragraphs: [
    'In the tradition of the great Parisian maisons, Irévois was founded on a single conviction: that a second passport or a new residence is never merely a document. It is an heirloom — a freedom passed from one generation to the next.',
    'We work with a deliberately limited number of clients each year, pairing every family with a senior partner who oversees each step personally — from the first private conversation to the day the passport is placed in their hands.',
  ],
  stats: [
    { value: 10, suffix: '+', label: 'Years of practice' },
    { value: 50, suffix: 'k+', label: 'Jurisdictions advised' },
    { value: 100, suffix: '+', label: 'Families served' },
  ],
};

export const home = { meta, hero, about, services, programmes, journey, quote, values, blogs, cta };
