import { closing as sharedClosing } from '../shared/closing';
import type { ClosingContent, ContactContent, PageMeta, VisitContent } from '../types';

const meta: PageMeta = {
  title: 'Contact Us — Irévois',
  description: 'Request a private consultation. A senior partner will respond personally within one business day. All correspondence is held in strict confidence.',
};

const contact: ContactContent = {
  eyebrow: '— Rendez-vous',
  title: 'Begin with a private conversation',
  text: 'A senior partner will respond personally within one business day. All correspondence is held in strict confidence.',
  form: {
    title: 'Request a private consultation',
    // DRAFT: the design shows this address in brackets. Confirm it exists before launch.
    email: 'contact@irevois.com',
    interests: [
      'Citizenship by Investment',
      'Residency by Investment',
      'Private Client Relocation',
      'Wealth & Tax Coordination',
      'Family & Succession Planning',
      'Corporate & Executive Mobility',
    ],
    meetings: ['Private call, secure line', 'In Paris, at La Maison', 'At your residence'],
    button: 'Send enquiry',
    note: 'Your email app should now open with your enquiry ready to send. If it does not, please write to',
  },
  details: {
    title: 'Nous écrire',
    // DRAFT: everything in [brackets] is a placeholder from the design.
    items: [
      { label: 'Private line', lines: ['[+33 Phone]'] },
      { label: 'Correspondence', lines: ['[contact@irevois.com]'] },
      { label: 'La Maison, Paris', lines: ['[Street address]', '[Postcode] Paris, France', 'By appointment only'] },
      { label: 'Hours', lines: ['[Mon – Fri, 9:00 – 18:00 CET]'] },
    ],
  },
};

// DRAFT: put the full street address in `place` once it is known, and the map will mark it.
const visit: VisitContent = { eyebrow: 'Nous trouver', title: 'Visit La Maison in Paris.', place: 'Paris, France' };

// The button leads back up to the form.
const closing: ClosingContent = { ...sharedClosing, button: { ...sharedClosing.button, href: '#enquiry' } };

export const contactUs = { meta, contact, visit, closing };
