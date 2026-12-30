import type { LinkItem } from './types';

/** Everything shared by all pages: top bar, navigation and footer. */
export const site = {
  name: 'Irévois',
  tagline: 'L’esprit de Paris',

  topBar: {
    left: 'Maison fondée à Paris',
    offices: { label: 'Global offices' } as LinkItem,
    languages: [{ label: 'EN' }, { label: 'FR' }] as LinkItem[],
  },

  nav: [
    { label: 'About Us', href: '/about-us' },
    { label: 'Citizenship', href: '/citizenship' },
    { label: 'Residence', href: '/residence' },
    { label: 'Private Clients', href: '/private-clients' },
    { label: 'Programmes', href: '/programmes' },
    { label: 'Le Parcours', href: '/le-parcours' },
  ] as LinkItem[],

  headerButton: { label: 'Private consultation', href: '/contact-us' } as LinkItem,

  contact: {
    title: 'Contact Us',
    address: '4517 Washington Ave. Manchester, Kentucky 39495',
    hours: 'Hours: 8:00 - 17:00, Mon - Sat',
    email: 'support@travila.com',
  },

  /** Chat window in the corner. It opens WhatsApp with the visitor's message, addressed to `number`. */
  chat: {
    // DRAFT: the WhatsApp number with its country code, digits only, e.g. '33612345678'.
    // While it is empty the chat shows only during development, never on the published site.
    number: '',
    title: 'Private concierge',
    subtitle: 'Continues on WhatsApp',
    greeting: ['Bonjour, and welcome to Irévois.', 'How may we help you and your family?'],
    topics: [
      { label: 'Citizenship', message: 'Hello, I would like to know more about citizenship by investment.' },
      { label: 'Residence', message: 'Hello, I would like to know more about residency by investment.' },
      { label: 'Which programme suits us?', message: 'Hello, I would like help choosing the right programme for my family.' },
      { label: 'Book a consultation', message: 'Hello, I would like to arrange a private consultation.' },
    ],
    placeholder: 'Write your message',
    sent: 'WhatsApp is opening with your message. Press send there to deliver it.',
    retry: 'Open WhatsApp again',
  },

  social: {
    title: 'Follow us',
    links: [
      { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
      { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/' },
      { label: 'Twitter', icon: 'twitter', href: 'https://x.com/' },
      { label: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
    ] as const,
  },

  footerColumns: [
    {
      title: 'Support',
      links: [
        { label: 'Forum support' },
        { label: 'Help Center' },
        { label: 'Live chat' },
        { label: 'How it works', href: '/le-parcours' },
        { label: 'Security' },
        { label: 'Privacy', href: '/privacy-policy' },
        { label: 'Charges logs' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about-us' },
        { label: 'Community Blog', href: '/blog' },
        { label: 'Jobs and Careers' },
        { label: 'Contact Us', href: '/contact-us' },
        { label: 'Our Awards' },
        { label: 'Agencies' },
      ],
    },
    {
      title: 'Services',
      muted: true,
      links: [
        { label: 'Tour Guide' },
        { label: 'Tour Booking' },
        { label: 'Hotel Booking' },
        { label: 'Ticket Booking' },
        { label: 'Rental Services' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms of Service', href: '/terms-and-conditions' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Cookies Policy', href: '/cookie-policy' },
        { label: 'Data Processing', href: '/data-processing' },
        { label: 'Data Policy', href: '/data-processing' },
        { label: 'Refund Policy', href: '/refund-policy' },
      ],
    },
  ] as { title: string; muted?: boolean; links: LinkItem[] }[],

  copyright: 'copyright irevois © 2026',
  legalLinks: [
    { label: 'terms and conditions', href: '/terms-and-conditions' },
    { label: 'privacy and policy', href: '/privacy-policy' },
    { label: 'refund policy', href: '/refund-policy' },
    { label: 'terms and conditions', href: '/terms-and-conditions' },
  ] as LinkItem[],
};
