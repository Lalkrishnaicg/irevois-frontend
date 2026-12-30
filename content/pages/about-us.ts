import { closing } from '../shared/closing';
import { quote, values } from '../shared/quote';
import type {
  HeroContent,
  PageMeta,
  PartnersContent,
  PromisesContent,
  PurposeItem,
  StoryContent,
  TimelineContent,
} from '../types';

const meta: PageMeta = {
  title: 'About Us — Irévois',
  description: 'Irévois was founded in Paris to advise families who live across borders, with the care of an atelier and the patience of a private bank.',
};

const hero: HeroContent = {
  eyebrow: '— Notre histoire',
  title: 'The quiet architecture of a life lived across borders.',
  text: 'Irévois was founded in Paris to advise families who live across borders, with the care of an atelier and the patience of a private bank.',
  primary: { label: 'Meet the partners', href: '#partners' },
  secondary: { label: 'Our journey', href: '#parcours' },
};

const story: StoryContent = {
  eyebrow: 'I · La maison',
  title: 'A second passport is never merely a document.',
  image: { src: '/images/maison.jpg', alt: 'Two advisers in suits standing in a bright glass-walled office' },
  // DRAFT: the design repeats the same paragraph twice. Replace the second one.
  paragraphs: [
    'We work with a deliberately limited number of clients each year, pairing every family with a senior partner who oversees each step personally — from the first private conversation to the day the passport is placed in their hands.',
    'We work with a deliberately limited number of clients each year, pairing every family with a senior partner who oversees each step personally — from the first private conversation to the day the passport is placed in their hands.',
  ],
  stats: [
    { value: 10, suffix: '+', label: 'Years of practice' },
    { value: 50, suffix: 'k+', label: 'Jurisdictions advised' },
    { value: 100, suffix: '+', label: 'Families served' },
  ],
};

// DRAFT: the design uses the same text under Mission and Vision. Replace the second one.
const purpose: PurposeItem[] = [
  {
    eyebrow: 'II · Mission',
    title: 'To make belonging effortless for the globally rooted.',
    text: 'We compose every mandate around the family, never around the programme, so that each move is lawful, considered and quietly executed.',
  },
  {
    eyebrow: 'III · Vision',
    title: 'A world where mobility is an heirloom, not a transaction.',
    text: 'We compose every mandate around the family, never around the programme, so that each move is lawful, considered and quietly executed.',
  },
];

const promises: PromisesContent = { eyebrow: 'IV · Nos valeurs', title: 'Three promises we keep.', items: values };

const timeline: TimelineContent = {
  eyebrow: 'V · Notre parcours',
  title: 'Four movements, one quiet hand.',
  items: [
    { year: '2023', title: 'Founded in Paris', text: 'A single conviction and a small private practice.' },
    { year: '2024', title: 'Global offices', text: 'Partners placed where our families live and work.' },
    { year: '2025', title: 'Portfolio of nations', text: 'Europe, the Caribbean, Gulf & Asia and the Americas.' },
    { year: '2026', title: 'A limited house', text: 'Few clients each year, each with a senior partner.' },
  ],
};

const partners: PartnersContent = {
  eyebrow: 'VI · Les associés',
  title: 'The partners behind the house.',
  text: 'Each family is led by a senior partner, never passed down a chain.',
  // DRAFT: the design leaves the names as [Name].
  people: [
    { name: '[Name]', role: 'Founding partner', image: { src: '/images/partner-1.jpg', alt: 'Portrait of the founding partner' } },
    { name: '[Name]', role: 'Head of citizenship', image: { src: '/images/partner-2.jpg', alt: 'Portrait of the head of citizenship' } },
    { name: '[Name]', role: 'Head of wealth & tax', image: { src: '/images/partner-3.jpg', alt: 'Portrait of the head of wealth and tax' } },
  ],
};

export const aboutUs = { meta, hero, story, purpose, promises, quote, timeline, partners, closing };
