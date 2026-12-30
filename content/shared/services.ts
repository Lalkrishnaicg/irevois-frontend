import type { ServicesContent } from '../types';

const text =
  'A second nationality through government-approved programmes — selected for passport strength, family inclusion and long-term stability.';

export const services: ServicesContent = {
  eyebrow: 'II · Les services',
  title: 'The art of belonging, everywhere.',
  text: 'Six disciplines, one atelier. Each mandate is composed around the family — never around the programme.',
  // The design uses the same text on all six cards. Give each card its own `text` here.
  items: [
    { icon: 'passport', title: 'Citizenship by\nInvestment', text },
    { icon: 'residence', title: 'Residency by\nInvestment', text },
    { icon: 'luggage', title: 'Private Client\nRelocation', text },
    { icon: 'globe', title: 'Wealth & Tax\nCoordination', text },
    { icon: 'passport', title: 'Family &\nSuccession Planning', text },
    { icon: 'globe', title: 'Corporate &\nExecutive Mobility', text },
  ],
};
