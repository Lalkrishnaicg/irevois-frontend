import type { ProgrammesContent } from '../types';

export const programmes: ProgrammesContent = {
  eyebrow: 'III · Les programmes',
  title: 'A carefully kept portfolio of nations.',
  text: 'Programme terms, thresholds and availability evolve. Each is reviewed with you in a private consultation against the latest official guidance.',
  regions: [
    {
      name: 'Europe',
      image: { src: '/images/region-europe.jpg', alt: 'A woman running across the square in front of Notre-Dame de Paris' },
      programmes: [
        { nation: 'Portugal', route: 'Golden Residence Permit' },
        { nation: 'Greece', route: 'Golden Visa' },
        { nation: 'Malta', route: 'Permanent Residence' },
        { nation: 'Italy', route: 'Investor Visa' },
        { nation: 'Monaco', route: 'Private Residency' },
      ],
    },
    // DRAFT: the design only shows the Europe list. Check the three lists below,
    // before launch. Add an `image` to a region and it replaces the rosette plate.
    {
      name: 'The Caribbean',
      programmes: [
        { nation: 'Antigua & Barbuda', route: 'Citizenship' },
        { nation: 'Dominica', route: 'Citizenship' },
        { nation: 'Grenada', route: 'Citizenship' },
        { nation: 'St Kitts & Nevis', route: 'Citizenship' },
        { nation: 'Saint Lucia', route: 'Citizenship' },
      ],
    },
    {
      name: 'Gulf & Asia',
      programmes: [
        { nation: 'UAE', route: 'Golden Visa' },
        { nation: 'Saudi Arabia', route: 'Premium Residency' },
        { nation: 'Singapore', route: 'Global Investor' },
        { nation: 'Malaysia', route: 'My Second Home' },
        { nation: 'Thailand', route: 'Long-Term Resident' },
      ],
    },
    {
      name: 'The Americas',
      programmes: [
        { nation: 'United States', route: 'EB-5 Investor' },
        { nation: 'Panama', route: 'Qualified Investor' },
        { nation: 'Costa Rica', route: 'Investor Residency' },
        { nation: 'Uruguay', route: 'Permanent Residence' },
        { nation: 'Paraguay', route: 'Investor Residency' },
      ],
    },
  ],
};
